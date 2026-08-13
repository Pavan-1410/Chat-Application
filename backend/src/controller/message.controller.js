import User from "../models/user.models.js";
import Message from "../models/messages.model.js";
import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketID } from "../lib/socket.js";
import { io } from "../lib/socket.js";
export const getUserForSidebar = async(req, res)=>{
    try{
        const loggedInUserId = req.user._id;
        const filteredUsers = await User.find({_id: {$ne:loggedInUserId}}).select("-password")
        res.status(200).json(filteredUsers)
    }catch(error){
        console.log("error in getUserForSidebar : ", error.message);
        res.status(500).json({msg:"Inter Server error"})
    }
}

export const getMessages = async(req,res)=>{
    try{
        const {id:userToChatId} = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or:[
                {senderId:myId , receiverId:userToChatId},
                {senderId:userToChatId , receiverId:myId}
            ]
        })
        res.status(200).json(messages)
    }catch(error){
    console.log("error in getMessages : ", error.message);
    res.status(500).json({msg:"Inter Server error"})        
    }
}


export const sendMessage = async(req,res)=>{
    try{
        const {id:receiverId} = req.params;
        const senderId = req.user._id;
        const {text,image} = req.body;

        let imageUrl;
        // upload image to cloudinary
        if(image){
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image:imageUrl,
        })

        await newMessage.save()

        // rend real time message to user
        // first get receiver ID
        const recieverSocketID = getReceiverSocketID(receiverId)
        // this if check if the user is online and send
        if(recieverSocketID){
            // used emit => send to all but want to send particular so emit.to(ID)
            io.to(recieverSocketID).emit("newMessage",newMessage) // "newMessage" is the event name
        }
        res.status(201).json(newMessage)
       
    }catch(error){
    console.log("error in sendMessage : ", error.message);
    res.status(500).json({msg:"Inter Server error"})        
    }
}