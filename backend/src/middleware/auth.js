import { verifyToken } from "../utils/jwt.js";

export const requireAuth = (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    const err = new Error("Unauthorized");
    err.status = 401;
    throw err;
  }

  const token = header.split(" ")[1];
  const payload = verifyToken(token);
  req.user = payload;
  next();
};
