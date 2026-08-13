import React from 'react';
import { useChatStore } from '../store/useChatStore';
import NoChatSelected from '../components/NoChatSelected'
import Sidebar from '../components/Sidebar'
import ChatContainer from "../components/ChatContainer";

const HomePage = () => {
  const {selectedUser} = useChatStore();
  return(
    <div className='dh-screen bg-base-200'>
      <div className='flex items-center justify-center pt-5 pb-5 px-4'>
        <div className='bg-base-100 rounded-lg shadow-cl w-full max-w-6xl h-[calc(100vh-8rem)]'>
          <div className='flex h-full rounded-lg overflow-hidden'>
            <Sidebar />
            
            {selectedUser ? <ChatContainer /> : <NoChatSelected />}
          </div>
        </div>

      </div>
    </div>
  );
};

export default HomePage;