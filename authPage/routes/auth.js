import express from 'express'
import { loginController, signupController } from '../controllers/authController.js'

const authRouter = express()

authRouter.post('/signup', signupController)
authRouter.post('/login', loginController)

export default authRouter