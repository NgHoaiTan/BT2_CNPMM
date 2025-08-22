const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.get("/", userController.getAllUsers);
router.get("/users/new", userController.getNewUserForm);
router.post("/users", userController.createUser);
router.get("/users/:id", userController.getUserDetail);
router.get("/users/:id/edit", userController.getEditUserForm);
router.put("/users/:id", userController.updateUser);
router.delete("/users/:id", userController.deleteUser);

module.exports = router;