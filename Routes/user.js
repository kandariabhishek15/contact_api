import express from "express";
import { register , login } from "../Controllers/user.js";

const router = express.Router();

//user register
//api dsc: user register
//api method: post
//endpoint: /api/user/register 

router.post('/register', register)

//user login
//api dsc: user login
//api method: post
//endpoint: /api/user/Login

router.post('/login', login)

export default router