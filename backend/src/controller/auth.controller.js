import express from "express"
import User from "../models/user.models.js";
import bcrypt from "bcryptjs"
import { generateToken } from "../lib/utils.js";
import cloudinary from "../lib/cloudinary.js";
export const signup = async (req,res)=>{
    
    const{fullname,email,password} = req.body;
    try{
        if(!fullname || !email || !password) {
            return res.status(400).json({message : "All  fields are mendatory"})
        }
        if(password.length < 6){
            return res.status(400).json({message : "Password must be of 6 characters"})
        }
        const user = await User.findOne({email});
        if(user) return res.status(400).json({message : "User already exists"})
        
        const hashpassword = await bcrypt.hash(password,10)

        const newUser = new User({
            fullname,
            email,
            password:hashpassword
        })

        if(newUser){
            // token generation
            generateToken(newUser._id,res);
            await newUser.save()
            res.status(201).json({
                _id:newUser._id,
                fullname: newUser.fullname,
                email : newUser.email,
                profilePic : newUser.profilepic,
            })
        }else{
            res.status(400).json({msg:"Invalid user data"})
        }

    }catch(error){
        console.log("Error in signup controller",error.message)
        res.status(500).json({msg:"Internal Server Error"})
    }

}
export const login = async(req,res)=>{
    try{
    const {email, password} = req.body

    const user = await User.findOne({email}) 
    console.log(user)
    if(!user){
        return res.status(400).json({msg:"User not exists"})
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password)

    if(!isPasswordCorrect){
        return res.status(400).json({msg:"Incorrect Password"})
    }
    generateToken(user._id,res);
    res.status(200).json({
        _id:user._id,
        fullname: user.fullname,
        email : user.email,
        profilePic : user.profilepic,        
    })

    }catch(error){
        console.log("Error in login controller",error.message)
        res.status(500).json({msg:"Internal Server Error"})
    }

}
export const logout = (req,res)=>{
    try{
        res.cookie("jwt","",{maxAge:0})
        res.status(200).json({msg:"logout success"})

    }catch(error){
        console.log("Error in logout controller",error.message)
        res.status(500).json({msg:"Internal Server Error"})
    }
}
export const updateProfile = async (req,res)=>{
    try{
        const {profilePic} = req.body;
        const userId = req.userId;

        if(!profilePic) return res.status(401).json({message:"Profile pic not found"})

        const uploadResponce = await cloudinary.uploader.upload(profilePic)
        const updateUser = await User.findByIdAndUpdate(
            userId,
            { profilepic: uploadResponce.secure_url },
            { new: true, runValidators: true }
        ).select("-password")
        
        res.status(200).json(updateUser);


    }catch(error){
        console.log("Error in update profile",error.message)
        res.status(500).json({msg:"Internal Server Error"})
    }
}

export const checkAuth = (req,res)=>{
    try{
        res.status(200).json(req.user)
    }catch(error){
        console.log("Error in update profile",error.message)
        res.status(500).json({msg:"Internal Server Error"})
    }
}