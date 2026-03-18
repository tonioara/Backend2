import { Router} from "express";
import { UserModel } from "../models/user.models.js";

import { validateLogin } from "../middlewares/validator.js";
import { generateTokens } from "../utils/jwt.js";
import { comparePassword } from "../utils/auth.js";


const router = Router()

router.post('/login', validateLogin, async (req,res)=>{
    const {email, password} = req.body
    try {
        const user = await UserModel.findOne({email})
        console.log("user:", user)

        const isPasswordValid = await comparePassword(password, user.password)  

        console.log("isPasswordValid:", isPasswordValid)
        if(!user || !isPasswordValid){
            return res.status(401).json({message: "Usuario o contraseña incorrectos"})
        }

        // Generar tokens
        const { accessToken, refreshToken } = generateTokens(user)
        res.cookie('refreshToken', refreshToken, { httpOnly: true, secure: false , maxAge: 7 * 24 * 60 * 1000 })
        //

        req.session.user = { 
            email: user.email,
              id: user._id
             }
        res.status(200).json({ message: "Login successful",accessToken, user: req.session.user })
    } catch (error) {
        res.status(500).json({message: "Error interno del servidor"})
    }
})
router.post('/logout', async  (req,res)=>{
    req.session.destroy(err=>{
        if(err){
            return res.status(500).json({message: "Error al cerrar sesión"})
        }
        res.clearCookie('connect.sid')
        res.status(200).json({message: "Logout successful"})
    })
})


export default router   