import { User } from "../Model/User.js"
import bcrypt from 'bcryptjs'
import jwt from "jsonwebtoken";


export const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (name == "" || email == "" || password == "")
        return res.json({
            message: "all feilds are req"
        });

        let user = await User.findOne({email})
        if(user) res.json({message:"user exist",success:false})

  const hashpas = await bcrypt.hash(password,10)
  
            user = await User.create({name, email, password: hashpas});


    // console.log("printing the data ", req.body)
    res.json({
        message: 'user created done',
        success: true,
        user
    })

};


export const login = async (req,res)=>{
 const {email, password} = req.body;
  if (email == "" || password == "")
        return res.json({message: "all feilds are req"});

  const user = await User.findOne({email});

  if(!user) return res.json({message:"user not exist" , success: false});

  const validPass = await bcrypt.compare(password,user.password);

  if(!validPass) return res.json({message:"invalid password",success: false})

    const token = jwt.sign({userId : user._id},process.env.JWT,{
        expiresIn: '1d'
})

    res.json({message:`welcome ${user.name}` , token ,success: true})
};