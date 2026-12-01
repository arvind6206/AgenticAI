import { UserModel } from "../model/User.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export const signupController = async (req, res) => {
    try {
        const {fname, email, password} = req.body;

        if(!fname || !email || !password){
            return res.status(400).json({
                msg: "These fields are required"
            })
        }

        const existingUser = await UserModel.findOne({email})
        if(existingUser){
            return res.status(400).json({
                msg: "User already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await UserModel.create({
            fname, 
            email,
            password: hashedPassword
        })

        return res.status(201).json({
            msg: "User created successfully",
            user
        })
    } catch (error) {
        return res.status(500).json({
            msg: `Error while signup: ${error}`
        })
    }
}

export const loginController = async (req, res) => {
    try {
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({
                msg: "email and password are required"
            })
        }

        const findUser = await UserModel.findOne({email})
        if(!findUser){
            return res.status(400).json({
                msg: "User doesn't exists"
            })
        }

        const matched = bcrypt.compare(password, findUser.password)

        if(!matched){
            return res.status(400).json({
                msg: "Incorrect Password"
            })
        }

        const token = jwt.sign({
            id: findUser._id
        }, process.env.JWT_SECRET)

        return res.status(200).json({
            msg: "Login Successfully",
            findUser,
            token
        })
    } catch (error) {
        return res.status(500).json({
            msg: `Error while Login: ${error}`
        })
    }
}