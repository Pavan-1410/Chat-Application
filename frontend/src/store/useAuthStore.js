import {create} from 'zustand'
import { axiosInstance } from '../lib/axios';
import toast from 'react-hot-toast';
import { io } from "socket.io-client";

const BASE_URL = import.meta.env.VITE_SOCKET_URL

export const useAuthStore = create((set,get)=>({
    authUser: null,

    isCheckingAuth: true,
    isSigningUp: false,
    isLoggingIng: false,
    isUpdatingProfile: false,
    isCheckingAuth: true,
    onlineUsers: [],
    socket:null,

    checkAuth : async ()=>{
        try{
            const res = await axiosInstance.get("/auth/check")
            set ({authUser : res.data})
            get().connectSocket()  
        }catch(error){
            console.log("error in checkAuth" , error);
            set({authUser:null});
        }finally{
            set({isCheckingAuth: false})
        }
    },

    signUp : async (data)=>{
        set({isSigningUp: true})
        try{
            const res = await axiosInstance.post("/auth/signup", data)
            set ({authUser : res.data})
            toast.success("Account Created Successfully")
            get().connectSocket()  
        }catch(error){
            console.log("error in signup" , error);
            toast.error(error.response.data.msg)
        }finally{
            set({isSigningUp: false})
        }
    },
    
    login : async (data)=>{
    set({isLoggingIng:true})
    try {
        const res = await axiosInstance.post("/auth/login",data)
        set({authUser: res.data})
        toast.success("Login Successfully") 
        get().connectSocket()       
    } catch (error) {
        console.log("error in Login" , error);
        toast.error(error.response.data.msg)
    }finally{
        set({isLoggingIng: false})
    }

    },
    logout : async ()=>{
        try {
            await axiosInstance.post("/auth/logout")
            set({authUser: null})
            toast.success("Logout Successfully")
            get().dissconnectSocket()

        } catch (error) {
             console.log("error in Logout" , error);
             toast.error(error.response.data.msg)
        }
    },

    updateProfilePic : async(data)=>{
        set({isUpdatingProfile : true})
        try {
            const res = await axiosInstance.put("/auth/update-profile", data)
            // console.log(res.data)
            set({authUser : res.data})
            toast.success("Profile Updated Successfully")
        } catch (error) {
            console.log("error in updateProfilePic" , error);
             toast.error(error.response.data.msg)
        }finally{
            set({isUpdatingProfile : false})
        }
    },

    connectSocket : ()=>{
        const {authUser} = get()
        // if the user is not authenticated or already the connection is made then do not connect again 
        if( !authUser || get().socket?.connected) return

        // pass user ID
        const socket = io(BASE_URL,{
            query:{
                userId : authUser._id,
            }
        }
        )
        socket.connect()
        // add some value to socket
        set({socket : socket})

        socket.on("getOnlineUsers",(userIds)=>{
            set({onlineUsers : userIds})
        })

    },

    dissconnectSocket : ()=>{
        if(get().socket?.connect) get().socket.disconnect();
    },

}));