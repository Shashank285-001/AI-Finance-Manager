const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { generateTokens } = require("../utils/generateTokens")


/* =================================
REGISTER
================================= */

exports.register = async (req,res)=>{
    try{

        const { name,email,password } = req.body

        const existingUser = await User.findOne({ email })

        if(existingUser){
            return res.status(400).json({
                message:"User already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
            name,
            email,
            password:hashedPassword,
            role:"user"
        })

        res.status(201).json({
            message:"User registered successfully"
        })

    }catch(err){

        res.status(500).json({
            message:err.message
        })

    }
}



/* =================================
LOGIN
================================= */

exports.login = async (req,res)=>{
    try{

        const { email,password } = req.body

        const user = await User.findOne({ email })

        if(!user){
            return res.status(400).json({
                message:"Invalid credentials"
            })
        }

        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
            return res.status(400).json({
                message:"Invalid credentials"
            })
        }

        const { accessToken, refreshToken } = generateTokens(user)

        // save refresh token
        user.refreshToken = refreshToken
        await user.save()

        // set cookie
        res.cookie("refreshToken",refreshToken,{
            httpOnly:true,
            secure:false, // true in production
            sameSite:"lax",
            maxAge:7*24*60*60*1000
        })

        res.json({
            accessToken,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        })

    }catch(err){
        res.status(500).json({
            message:err.message
        })
    }
}



/* =================================
REFRESH TOKEN
================================= */

exports.refresh = async (req,res)=>{

    try{

        const token = req.cookies.refreshToken

        if(!token){
            return res.status(401).json({
                message:"No refresh token"
            })
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_REFRESH_SECRET
        )

        const user = await User.findById(decoded.id)

        if(!user || user.refreshToken !== token){
            return res.status(403).json({
                message:"Refresh token reused or invalid"
            })
        }

        const { accessToken, refreshToken } = generateTokens(user)

        user.refreshToken = refreshToken
        await user.save()

        res.cookie("refreshToken",refreshToken,{
            httpOnly:true,
            secure:false,
            sameSite:"lax",
            maxAge:7*24*60*60*1000
        })

        res.json({
            accessToken,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        })

    }catch(err){

        res.status(403).json({
            message:"Invalid refresh token"
        })

    }
}



/* =================================
LOGOUT
================================= */

exports.logout = async (req,res)=>{

    try{

        const token = req.cookies.refreshToken

        if(token){

            const user = await User.findOne({
                refreshToken:token
            })

            if(user){
                user.refreshToken = null
                await user.save()
            }
        }

        res.clearCookie("refreshToken")

        res.json({
            message:"Logged out successfully"
        })

    }catch(err){

        res.status(500).json({
            message:err.message
        })

    }
}