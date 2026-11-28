import {
  randomBytes,
  randomUUID,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { DbConection } from "../config/db.js";

const connection = await DbConection();

const hashPassword = (password) => {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derivedKey}`;
};

const verifyPassword = (password, storedHash) => {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const derivedKey = scryptSync(password, salt, 64);
  const keyBuffer = Buffer.from(key, "hex");
  return timingSafeEqual(derivedKey, keyBuffer);
};

export class UsersModel {
  static async getAllUsers() {
    const [result] = await connection.query(
      "SELECT BIN_TO_UUID(id) AS id, username, email FROM users ORDER BY username ASC;",
    );
    return result;
  }

  static async getUserById(id) {
    const [result] = await connection.query(
      "SELECT BIN_TO_UUID(id) AS id, username, email FROM users WHERE id = UUID_TO_BIN(?);",
      [id],
    );
    return result[0];
  }

  static async getUserByEmail(email) {
    const [result] = await connection.query(
      "SELECT BIN_TO_UUID(id) AS id, username, email, password FROM users WHERE email = ?;",
      [email],
    );
    return result[0];
  }

  static async createUser({ username, email, password }) {
    const [existing] = await connection.query(
      "SELECT id FROM users WHERE email = ? OR username = ?;",
      [email, username],
    );
    if (existing.length > 0) {
      return null;
    }

    const id = randomUUID();
    const hashedPassword = hashPassword(password);

    await connection.query(
      "INSERT INTO users (id, username, email, password) VALUES (UUID_TO_BIN(?), ?, ?, ?);",
      [id, username, email, hashedPassword],
    );

    return this.getUserById(id);
  }

  static async login({ email, password }) {
    const user = await this.getUserByEmail(email);
    if (!user || !verifyPassword(password, user.password)) {
      return null;
    }

    const { password: _, ...safeUser } = user;
    return safeUser;
  }

  static async updateUser(id, data) {
    const userToUpdate = await this.getUserById(id);
    if (!userToUpdate) {
      return null;
    }

    const hashedPassword = data.password ? hashPassword(data.password) : null;

    await connection.query(
      `UPDATE users
       SET username = COALESCE(?, username),
           email = COALESCE(?, email),
           password = COALESCE(?, password)
       WHERE id = UUID_TO_BIN(?);`,
      [data.username ?? null, data.email ?? null, hashedPassword, id],
    );

    return this.getUserById(id);
  }

  static async deleteUser(id) {
    const userToDelete = await this.getUserById(id);
    if (!userToDelete) {
      return null;
    }

    await connection.query("DELETE FROM users WHERE id = UUID_TO_BIN(?);", [
      id,
    ]);
    return userToDelete;
  }
}
