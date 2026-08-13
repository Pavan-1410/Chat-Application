import React, { useEffect, useRef,useLayoutEffect } from 'react';
import { useChatStore } from '../store/useChatStore';
import ChatHeader from './ChatHeader';
import InputField from './InputField';
import MessageSkeleton from './skeleton/MessageSkeleton'
import { useAuthStore } from '../store/useAuthStore';
import defaultProfilePic from '../store/image.png'
import {formatMessageTime} from '../lib/utils.js'
const ChatContainer = () => {
  const {getMessages, isLoadingMessages, messages, selectedUser, subscribeToMessage, unSubscribeFromMessaage } =  useChatStore();
  const {authUser} = useAuthStore();
  const messageEndRef = useRef(); 
  const isFirstLoad = useRef(true);
       

  useEffect(()=>{
    if (selectedUser?._id) getMessages(selectedUser._id)
      subscribeToMessage()
    return ()=> unSubscribeFromMessaage()
  },[getMessages, selectedUser?._id,subscribeToMessage,unSubscribeFromMessaage ])

useLayoutEffect(() => {
    if (isFirstLoad.current) {
        messageEndRef.current?.scrollIntoView({
            behavior: "auto"
        });

        isFirstLoad.current = false;
    } else {
        messageEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }
}, [messages]);

  useEffect(() => {
    isFirstLoad.current = true;
}, [selectedUser?._id]);

  if (isLoadingMessages) return(
    <div className='flex-1 flex flex-col overflow-auto'>
      <ChatHeader/>
      
      <MessageSkeleton/>
      <InputField/>
    </div>
  )
  return(
      <div className='flex-1 flex flex-col overflow-auto'>
          <ChatHeader />

          <div className='flex-1 overflow-auto p-4 space-y-4'>
             {messages.map((message)=>(
              
              <div 
                key={message._id}
                className={`chat ${message.senderId === authUser._id ? "chat-end" : "chat-start" }`}>
                <div className='chat-image avatar'>
                  <div className='size-10 rounded-full border'>
                    <img src={
                      messages.senderId === authUser._id ? authUser.profilepic || defaultProfilePic :
                      selectedUser.profilepic || defaultProfilePic
                    } 
                    alt="profilepic" />
                  </div>
                </div>
                <div className='chat-header mb-1'>
                  <time className='text-xs opacity-50 ml-1'>{formatMessageTime(message.createdAt)}</time>
                </div>
                  <div className='chat-bubble flex flex-col'>
                    { message.image && (
                       <img 
                       src={message.image}
                       alt="Attachment"
                       className='sm:max-w-xs rounded-mb mb-2'
                       /> 
                      )
                    }
                    { message.text && (
                      <p>{message.text}</p>
                    )}
                  </div>

              </div>
             ))

             }
             <div ref={messageEndRef}></div>

          </div>
          <InputField/>
      </div>

  )
};

export default ChatContainer;