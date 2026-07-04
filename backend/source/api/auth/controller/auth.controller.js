import { registerService, loginService } from "../service/auth.service.js";

export const registerController = async (req, res) => {
  const result = await registerService(req.body);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: result,
  });
};

export const loginController = async (req, res) => {
  const result = await loginService(req.body);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
};
