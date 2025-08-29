import jwt from 'jsonwebtoken'
import { User } from '../Model/User.js'

export const isAthenticated = async (req,res,next)=>{

    const token = req.header('Auth')
    console.log("check token = ",token)

    
if(!token) return res.json({message:"login first"})

    const decoded = jwt.verify(token,process.env.JWT);

   const id = decoded.userId;

   let user = await User.findById(id)

   if(!user) return res.json({message:"user not find"})


    req.user = user;

    next();
}