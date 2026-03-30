// the actual logic for authentication api request response cycle

import User from '../models/User.js'
import generateToken from '../utils/generateToken.js'

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    // Check if user exists
    const userExists = await User.findOne({ email })

    if (userExists) {
      return res.status(400).json({ message: 'User already exist' })
    }

    // Since user not exist create the user
    // const user = await User.create({
    //    name,
    //    email,
    //    password,
    //    role
    // })
    const user = new User({
      name,
      email,
      password,
      role,
    })

    await user.save()

    // Send response with token
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user),
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Login Api

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    // find user
    const user = await User.findOne({ email })

    // check user + password
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user),
      })
    } else {
      res.status(401).json({ message: 'Invalid email or password' })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
