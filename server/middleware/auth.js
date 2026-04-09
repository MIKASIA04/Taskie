import jwt from 'jsonwebtoken';

const auth = (req, res, next) => {
  try {
    const header = req.header('Authorization');

    if (!header) {
      return res.status(401).json({ msg: 'No token provided' });
    }

    const token = header.startsWith('Bearer ')
      ? header.slice(7)
      : header;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("DECODED USER:", decoded); // 🔥 ADD THIS

    req.user = decoded.id; // 🔥 THIS MUST EXIST

    next();

  } catch (err) {
    console.log("AUTH ERROR:", err.message);
    res.status(401).json({ msg: 'Invalid token' });
  }
};

export default auth;