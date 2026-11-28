import { Router } from "express";
import { AuthController } from "../controllers/auth.controller.js";

export const createAuthRouter = ({ usersModel }) => {
  const authRouter = Router();

  const authController = new AuthController({
    usersModel,
  });

  authRouter.post("/register", authController.register);
  authRouter.post("/login", authController.login);
  authRouter.get("/users", authController.getAllUsers);
  authRouter.get("/users/:id", authController.getUserById);
  authRouter.patch("/users/:id", authController.updateUser);
  authRouter.delete("/users/:id", authController.deleteUser);

  return authRouter;
};
