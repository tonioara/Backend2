import { Router } from "express";
import { UserModel } from "../models/user.models.js";
import { hashPassword } from "../utils/auth.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";


 const router = Router()

 router.get('/', async (req,res)=>{
    try {
        const users = await UserModel.find()
        res.status(200).json({ message: "Usuarios obtenidos correctamente", payload: users })
    } catch (error) {
        res.status(500).json({message: error.message})
    }
 })

 router.get('/profile',isAuthenticated, async (req,res)=>{
    
    try {
        const user = req.session?.user
    if(!user) return res.status(401).json({message: "debes iniciar sesión para acceder a esta ruta"})
    
    res.status(200).json({ message: "Perfil obtenido correctamente",payload: user })
    } catch (error) {
        res.status(500).json({message: "Error interno del servidor", error: error.message})
    }
 })
// Ruta para crear un nuevo usuario. Recibe el nombre, correo electrónico y contraseña en el cuerpo de la solicitud. La contraseña se hashea utilizando la función hashPassword antes de almacenarla en la base de datos. Si la creación del usuario es exitosa, se devuelve el nuevo usuario con un estado 201. En caso de error, se devuelve un mensaje de error con un estado 500.

 router.post('/', async (req,res)=>{
    const {name, email, password} = req.body
    try {
        const passwordHash = await hashPassword(password)
        const newUser = await UserModel.create({name, email, password: passwordHash})
        res.status(201).json({ message: "Usuario creado correctamente", payload: newUser })
    } catch (error) {
        res.status(500).json({message: "Error interno del servidor", error: error.message})                  
    }   
    })


 router.get('/test', (req,res)=>{
  res.json({message: "Router funcionando"})

})  


 export default router