import { asyncHandler } from "../utils/asyncHandler.js";
import { createUser, findUserByEmail, comparePassword, findUserById } from "../services/auth.service.js";
import { signToken } from "../utils/jwt.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return res.status(409).json({ message: "Email already registered" });
  }

  const user = await createUser({ name, email, password, role: "agent" });
  const token = signToken({ id: user.id, email: user.email, role: user.role });

  res.status(201).json({ token, user });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await findUserByEmail(email);

  if (!user || !(await comparePassword(password, user.password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

export const profile = asyncHandler(async (req, res) => {
  const user = await findUserById(req.user.id);
  res.json(user);
});
