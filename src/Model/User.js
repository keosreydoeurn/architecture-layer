class User {
  constructor({ id, name, email, age, createdAt, updatedAt }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.age = age;
    this.createdAt = createdAt ?? new Date().toISOString();
    this.updatedAt = updatedAt ?? new Date().toISOString();
  }
}

module.exports = User;
