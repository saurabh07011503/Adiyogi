// Auth controller – handles admin login
const jwt = require('jsonwebtoken');

// @desc    Admin login
// @route   POST /api/auth/login
const adminLogin = (req, res) => {
    const { username, password } = req.body;

    const validUser = username === process.env.ADMIN_USERNAME;
    const validPass = password === process.env.ADMIN_PASSWORD;

    if (!validUser || !validPass) {
        return res.status(401).json({ message: 'Invalid username or password' });
    }

    const token = jwt.sign(
        { username, role: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: '8h' }
    );

    res.json({
        token,
        username,
        role: 'admin',
        message: 'Login successful',
    });
};

// @desc    Verify token validity
// @route   GET /api/auth/verify
const verifyToken = (req, res) => {
    res.json({ valid: true, admin: req.admin });
};

module.exports = { adminLogin, verifyToken };
