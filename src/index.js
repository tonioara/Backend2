import express from 'express'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import session from 'express-session'
import FileStore from 'session-file-store'
import MongoStore from 'connect-mongo'
import userRouter from './routes/user.router.js'
import authRouter from './routes/auth.router.js'
import { connectDB } from './config/db.js'


dotenv.config()

//settings

const app = express()
app.set('PORT', process.env.PORT)
const secret= process.env.SECRET
const fileStore = FileStore(session)


console.log(process.env.MONGO_URI)


// middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

app.use(session({
    store : MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
        ttl: 6000
    }),
    secret,
    resave: false,
    saveUninitialized: false
})) 
//routes
app.get('/',(req,res)=>{
    res.json({title: 'Home Page'})
})
app.use('/api/users', userRouter)   
app.use('/api/auth', authRouter)

//listeners
connectDB() 
app.listen(app.get("PORT"),()=>{
    console.log(`Server on port http://localhost:${app.get("PORT")}`);
})
