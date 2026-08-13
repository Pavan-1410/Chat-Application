import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create ((set,get)=>({
    messages: [],
    users:[],
    selectedUser:null,
    isLoadingUsers: false,
    isLoadingMessages: false,
    isMessageSending : false,

    getAllUsers : async ()=>{
        set({isLoadingUsers:true})
        try {
            const res = await axiosInstance.get('/message/users');
            set({users:res.data})
        } catch (error) {
            console.log("error is getallUSers : ",error)
            toast.error(error.response.data.msg)
        }finally{
            set({isLoadingUsers: false})
        }
    },

    getMessages : async(userId)=>{
        set({isLoadingMessages:true})
        try {
            const res = await axiosInstance.get(`/message/${userId}`)
            set({messages:res.data})
        } catch (error) {
            console.log("error is getMessages : ",error)
            toast.error(error.response.data.msg)
        }finally{
            set({isLoadingMessages:false})
        }
    },

    sendMessage : async (data)=>{
        const{ selectedUser, messages} = get();
        set({isMessageSending: true})
        try {
            const res = await axiosInstance.post(`message/send/${selectedUser._id}`,data)
            set({messages: [...messages, res.data]})
        } catch (error) {
                    if (error.response?.status === 413) {
            toast.error("Image is too large. Please select a smaller image.");
        } else {
            toast.error(
                error.response?.data?.msg || "Unable to send message"
            );
        }
            // console.log("error is sendMessage : ",error)
            // toast.error(error.response?.data?.msg || "Unable to send message")
        } finally {
            set({isMessageSending: false})
        }
    },

    // fucn to settel message
    subscribeToMessage : ()=>{
        const {selectedUser} = get()
        if(!selectedUser) return;

        const socket = useAuthStore.getState().socket;
        // listen to socket event
        socket.on('newMessage',(newMessage)=>{
        // not to send selected user
            if(newMessage.senderId !== selectedUser._id) return;
            set({
                messages : [...get().messages, newMessage]
            })
        })
    },
    unSubscribeFromMessaage : ()=>{
        const socket = useAuthStore.getState().socket;
        socket.off("newMessage")

    },
    setSelectedUser : (selectedUser)=>set({ selectedUser:selectedUser })
}))

