const jwt = require("jsonwebtoken")

module.exports = (req, res, next) => {

    const authHeader = req.headers.authorization

    // Check header exists
    if (!authHeader) {
        return res.status(401).json("No token provided")
    }

    // Check correct format: Bearer <token>
    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json("Invalid token format")
    }

    const token = authHeader.split(" ")[1]

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )

        req.user = decoded

        next()

    } catch (err) {

        if (err.name === "TokenExpiredError") {
            return res.status(401).json("Token expired")
        }

        return res.status(401).json("Invalid token")
    }
}