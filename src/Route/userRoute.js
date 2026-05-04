const express = require("express");
const userController = require("../controller/UserController");

const router = express.Router();

router.post("/", userController.create.bind(userController));
router.get("/", userController.get.bind(userController));
router.get("/:id", userController.show.bind(userController));
router.put("/:id", userController.update.bind(userController));
router.delete("/:id", userController.delete.bind(userController));

module.exports = router;
