import jwt from "jsonwebtoken"
import User from "../models/user.models.js"

export const protectRoute = async (req, res,next)=>{
    try{
        const token = req.cookies.jwt;
        if(!token) return res.status(401).json({message:"Unauthorized Token not provided"})
        
        const decode = jwt.verify(token, process.env.JWT_SECRET)
        if(!decode) return res.status(401).json({message:"Unauthorized Token Invalid"})

        const user = await User.findById(decode.userId).select("-password");

        if(!user){
            return res.status(401).json({message:"User not found"})
        }
        req.user = user;
        req.userId = user._id;

        next()

    }catch(error){
        console.log("Error in auth middleware controller",error.message)
        res.status(500).json({msg:"Internal Server Error"})

    }
} 