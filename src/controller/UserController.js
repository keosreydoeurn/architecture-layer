const BaseController = require("./BaseController");
const userService = require("../service/userService");

class UserController extends BaseController {
  async create(req, res) {
    try {
      const user = await userService.createUser(req.body);
      return this.success(res, user, "User created successfully", 201);
    } catch (error) {
      return this.error(res, error);
    }
  }

  async get(req, res) {
    try {
      const users = await userService.getUsers();
      return this.success(res, users, "Users fetched successfully");
    } catch (error) {
      return this.error(res, error);
    }
  }

  async show(req, res) {
    try {
      const user = await userService.getUserById(req.params.id);
      return this.success(res, user, "User fetched successfully");
    } catch (error) {
      return this.error(res, error);
    }
  }

  async update(req, res) {
    try {
      const user = await userService.updateUser(req.params.id, req.body);
      return this.success(res, user, "User updated successfully");
    } catch (error) {
      return this.error(res, error);
    }
  }

  async delete(req, res) {
    try {
      const user = await userService.deleteUser(req.params.id);
      return this.success(res, user, "User deleted successfully");
    } catch (error) {
      return this.error(res, error);
    }
  }
}

module.exports = new UserController();
