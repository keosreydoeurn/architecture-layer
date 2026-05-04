const User = require("../Model/User");
const { pool } = require("../database/database");

class UserRepository {
  mapUser(row) {
    return new User({
      id: row.id,
      name: row.name,
      email: row.email,
      age: row.age,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    });
  }

  async create(data) {
    try {
      const [result] = await pool.query(
        "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
        [data.name, data.email, data.age ?? null]
      );

      return this.findById(result.insertId);
    } catch (error) {
      if (error.code === "ER_DUP_ENTRY") {
        error.message = "Email already exists";
        error.statusCode = 409;
      }

      throw error;
    }
  }

  async findAll() {
    const [rows] = await pool.query("SELECT * FROM users ORDER BY id ASC");
    return rows.map((row) => this.mapUser(row));
  }

  async findById(id) {
    const [rows] = await pool.query("SELECT * FROM users WHERE id = ? LIMIT 1", [
      Number(id),
    ]);

    if (rows.length === 0) {
      return null;
    }

    return this.mapUser(rows[0]);
  }

  async update(id, data) {
    const user = await this.findById(id);

    if (!user) {
      return null;
    }

    try {
      await pool.query(
        "UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?",
        [
          data.name ?? user.name,
          data.email ?? user.email,
          data.age ?? user.age,
          Number(id),
        ]
      );
    } catch (error) {
      if (error.code === "ER_DUP_ENTRY") {
        error.message = "Email already exists";
        error.statusCode = 409;
      }

      throw error;
    }

    return this.findById(id);
  }

  async delete(id) {
    const user = await this.findById(id);

    if (!user) {
      return null;
    }

    await pool.query("DELETE FROM users WHERE id = ?", [Number(id)]);

    return user;
  }
}

module.exports = new UserRepository();
