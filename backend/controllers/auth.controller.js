import redisClient from "../lib/redis.js";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";

const generateTokens = (userId) => {

    const accessToken = jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: "15m",
    })

    const refreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
        expiresIn: "7d",
    })

    return { accessToken, refreshToken }

}






const storeRefreshToken = async (userId, refreshToken) => {
await redisClient.set(`refresh_token:${userId}`, refreshToken, {
    EX: 7 * 24 * 60 * 60,
});

};

const setCookies = (res, accessToken, refreshToken) => {
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 15 * 60 * 1000,
    });
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,

    });
};









export const signup = async (req, res) => {
    const { email, password, name, role } = req.body;

    try {
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: "User Already exists" });
        }
        const user = await User.create({ name, email, password, role });
        // autehnticate

        const { accessToken, refreshToken } = generateTokens(user._id);
        await storeRefreshToken(user._id, refreshToken);
       setCookies(res,accessToken,refreshToken);
        res.status(201).json({ _id: user._id,name:user.name,email:user.email,role:user.role });



    } catch (error) {
        console.log("error in signup controller",error.message);
        res.status(500).json({ message: error.message });
    }


};

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Find user by email
        const user = await User.findOne({ email });
        
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Compare password
        const isPasswordValid = await user.comparePassword(password);
        
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Generate tokens
        const { accessToken, refreshToken } = generateTokens(user._id);
        
        // Store refresh token in Redis
        await storeRefreshToken(user._id, refreshToken);
        
        // Set cookies
        setCookies(res, accessToken, refreshToken);
        
        // Return user data (excluding password)
        res.status(200).json({ 
            _id: user._id, 
            name: user.name, 
            email: user.email, 
            role: user.role 
        });

    } catch (error) {
        console.log("Error in login controller", error.message);
        res.status(500).json({ message: error.message });
    }
}

export const logout = async (req, res) => {
    try {
        // Clear refresh token from Redis
        const userId = req.user?.userId;
        if (userId) {
            await redisClient.del(`refresh_token:${userId}`);
        }
        
        // Clear cookies
        res.clearCookie('accessToken');
        res.clearCookie('refreshToken');
        
        res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
        console.log('Error in logout controller', error.message);
        res.status(500).json({ message: error.message });
    }
}

export const verify = async (req, res) => {
    try {
        // This endpoint is protected by protectRoute middleware
        // If we reach here, the token is valid
        res.status(200).json({ 
            message: 'Token is valid',
            user: {
                _id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                role: req.user.role
            }
        });
    } catch (error) {
        console.log('Error in verify controller', error.message);
        res.status(500).json({ message: error.message });
    }
}
