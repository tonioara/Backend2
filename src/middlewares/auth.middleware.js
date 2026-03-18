import { verifyAccessToken } from "../utils/jwt.js"

export const isAuthenticated = (req, res, next) => {
    const authHeaders = req.headers.authorization
    if(!authHeaders){
        return res.status(401).json({message: "No autorizado"})
    }
    const token = authHeaders.split(' ')[1]// Bearer y el token
    try {
        const decoded = verifyAccessToken(token)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(403).json({message: "Invalid token"})
    }
    
}