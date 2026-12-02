
// Import bcryptjs for password hashing
const bcrypt = require('bcryptjs');

// Import User Model
const   User  = require('../models/Users');

// Import jwt for authentication
const jwt = require('jsonwebtoken');

const secreteKey = "swer&*&^#*&^@HJHjsdhfksdfhskfhw9853734598374";

 const register = async (req,res)=>{
    try{
        const {name,email,password}=req.body;
        //validate
    if(!name ||!email ||!password){
        return res.status(400).json({message:"Please enter all fields"})
    }
    //check if user already exists
    const existingUser = await User.findOne({ email })
        if (existingUser) return res.status(400).json({ status: false, message: "Email Already registered" });

    //hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    //create new user
    const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();

    return res.status(201).json({ status: true, message: "Register successful" })
       
    }
    catch(err){
        return res.status(400).json({ status: false, message: "Something went wrong", error: error.message })
    }
}

 const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ status: false, message: "All files are require" })

        const user = await User.findOne({ email });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(400).json({ status: true, message: "Invalid Credential" })
        }

        const token = jwt.sign({ id: user._id, email: user.email }, secreteKey, { expiresIn: '1hr' })

        return res.status(201).json({ status: true, message: "Login successful", token: token , isAuthenticated: true })
    } catch (error) {
        return res.status(400).json({ status: false, message: "Something went wrong", error: error.message })
    }
}

 const profile = async (req, res) => {
    try {
        const token = req.headers?.authorization?.split(' ')[1];
        if (!token) return res.status(400).json({ status: false, message: "Access Denied" })

        jwt.verify(token, secreteKey, async (err, decode) => {
            const user = await User.findById(decode?.id)
            if(!user) return  res.status(400).json({ status: false, message: "Invalid Token"})
            const userData = {
                id: user?.id,
                name: user?.name,
                email: user?.email
            }
            return res.status(201).json({ status: true, message: "Profile Data", data: userData })
        })

    } catch (error) {
        return res.status(400).json({ status: false, message: "Something went wrong", error: error.message })
    }
}

module.exports = { register, login, profile };