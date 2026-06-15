import jwt from "jsonwebtoken";

// req and res are common next is
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) {
    res.status(401).json({ message: "No Token Provided" });
  }

  jwt.verify(token, process.env.JWT_SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid Token" });
    }
    req.userID = decoded.id;
    next(); // GO to the end point after authorization meaning to the next function
  });
}

export default authMiddleware
