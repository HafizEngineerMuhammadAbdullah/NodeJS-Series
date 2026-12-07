import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
//   const authorization = req.get("authorization");
//   const match = authorization && authorization.match(/^Bearer\s+(\S+)$/i);
const authorization = req.get("authorization");

const match = authorization && authorization.split(" ")[1];

  if (!match) {
    return res.status(401).json({
      success: false,
      message: "Authentication token required"
    });
  }

  try {
    const user = jwt.verify(match[1], process.env.JWT_SECRET);

    if (typeof user === "string" || !user.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token"
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired authentication token"
      });
    }

    return next(error);
  }
};