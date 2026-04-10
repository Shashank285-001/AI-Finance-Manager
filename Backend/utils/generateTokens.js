const jwt = require("jsonwebtoken")

/**
 ACCESS TOKEN
*/
const generateAccessToken = (user) => {

    return jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        { expiresIn: "15m" }
    )
}

/**
 REFRESH TOKEN
*/
const generateRefreshToken = (user, familyId) => {

    return jwt.sign(
        {
            id: user._id,
            familyId
        },
        process.env.JWT_REFRESH_SECRET,
        { expiresIn: "7d" }
    )
}

/**
 COMBINED TOKEN GENERATOR
*/
const generateTokens = (user, familyId = null) => {

    const accessToken = generateAccessToken(user)

    const refreshToken = generateRefreshToken(
        user,
        familyId || user._id.toString()
    )

    return {
        accessToken,
        refreshToken
    }
}

module.exports = {
    generateAccessToken,
    generateRefreshToken,
    generateTokens
}