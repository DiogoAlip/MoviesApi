import { DbConection } from "../config/db.js";

const connection = DbConection();

export class PersonalModel {
  static async getAllPersonal({ name, country, limit = 10, offset = 0 } = {}) {
    const conditions = [];
    const params = [];

    if (name) {
      conditions.push("name LIKE ?");
      params.push(`%${name}%`);
    }

    if (country) {
      conditions.push("country LIKE ?");
      params.push(`%${country}%`);
    }
    params.push(limit, offset);
    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const [result] = await connection.query(
      `SELECT id, name, country, birthdate, deathdate, biography, photo
       FROM persons
       ${whereClause}
       ORDER BY name ASC LIMIT ? OFFSET ?;`,
      params,
    );
    return result;
  }

  static async getPersonalById(id) {
    const [result] = await connection.query(
      "SELECT id, name, country, birthdate, deathdate, biography, photo FROM persons WHERE id = ?;",
      [id],
    );
    return result[0];
  }

  static async createPersonal(person) {
    const { name, country, birthdate, deathdate, biography, photo } = person;

    const [result] = await connection.query(
      "INSERT INTO persons (name, country, birthdate, deathdate, biography, photo) VALUES (?, ?, ?, ?, ?, ?);",
      [
        name,
        country,
        birthdate,
        deathdate ?? null,
        biography ?? null,
        photo ?? null,
      ],
    );

    return this.getPersonalById(result.insertId);
  }

  static async updatePersonal(id, person) {
    const personToUpdate = await this.getPersonalById(id);
    if (!personToUpdate) {
      return null;
    }

    await connection.query(
      `UPDATE persons
       SET name = COALESCE(?, name),
           country = COALESCE(?, country),
           birthdate = COALESCE(?, birthdate),
           deathdate = COALESCE(?, deathdate),
           biography = COALESCE(?, biography),
           photo = COALESCE(?, photo)
       WHERE id = ?;`,
      [
        person.name ?? null,
        person.country ?? null,
        person.birthdate ?? null,
        person.deathdate ?? null,
        person.biography ?? null,
        person.photo ?? null,
        id,
      ],
    );

    return this.getPersonalById(id);
  }

  static async deletePersonal(id) {
    const personToDelete = await this.getPersonalById(id);
    if (!personToDelete) {
      return null;
    }

    await connection.query("DELETE FROM persons WHERE id = ?;", [id]);
    return personToDelete;
  }
}
