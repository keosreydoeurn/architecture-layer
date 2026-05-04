const userRepository = require("../Repository/userRepository");

class UserService {
  async createUser(data) {
    if (!data.name || !data.email) {
      const error = new Error("Name and email are required");
      error.statusCode = 400;
      throw error;
    }

    return userRepository.create(data);
  }

  async getUsers() {
    return userRepository.findAll();
  }

  async getUserById(id) {
    const user = await userRepository.findById(id);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    return user;
  }

  async updateUser(id, data) {
    if (data.id && Number(data.id) !== Number(id)) {
      const error = new Error("User ID cannot be changed");
      error.statusCode = 400;
      throw error;
    }

    const user = await userRepository.update(id, data);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    return user;
  }

  async deleteUser(id) {
    const user = await userRepository.delete(id);

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      throw error;
    }

    return user;
  }
}

module.exports = new UserService();
