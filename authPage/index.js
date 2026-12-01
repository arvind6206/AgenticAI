import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import authRouter from './routes/auth.js'
dotenv.config()

const app = express()

app.use(express.json())

app.use('/api/v1/auth', authRouter)

const PORT = process.env.PORT
connectDB()

app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`)
})