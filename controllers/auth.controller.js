import z from "zod";
import {
  validateUser,
  validatePartialUser,
  validateLogin,
} from "../schemas/user.schema.js";

const isValidUuid = (id) => z.uuid().safeParse(id).success;

export class AuthController {
  constructor({ usersModel }) {
    this.usersModel = usersModel;
  }

  register = async (req, res) => {
    const { error, data } = validateUser(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const newUser = await this.usersModel.createUser(data);
    if (!newUser) {
      return res.status(409).json({
        success: false,
        message: "Username or email already exists",
      });
    }

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: newUser,
    });
  };

  login = async (req, res) => {
    const { error, data } = validateLogin(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const user = await this.usersModel.login(data);
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: user,
    });
  };

  getAllUsers = async (req, res) => {
    const users = await this.usersModel.getAllUsers();
    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: users,
    });
  };

  getUserById = async (req, res) => {
    const { id } = req.params;
    if (!isValidUuid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user ID" });
    }

    const user = await this.usersModel.getUserById(id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      data: user,
    });
  };

  updateUser = async (req, res) => {
    const { id } = req.params;
    if (!isValidUuid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user ID" });
    }

    const { error, data } = validatePartialUser(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const updatedUser = await this.usersModel.updateUser(id, data);
    if (!updatedUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  };

  deleteUser = async (req, res) => {
    const { id } = req.params;
    if (!isValidUuid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user ID" });
    }

    const deletedUser = await this.usersModel.deleteUser(id);
    if (!deletedUser) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: deletedUser,
    });
  };
}
