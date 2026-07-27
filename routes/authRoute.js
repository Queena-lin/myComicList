const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

//登入頁面
router.get("/login", authController.showLogin);

//接收登入資訊並驗證
router.post("/login", authController.login);

//session銷毀並登出
router.post("/logout", authController.logout);

module.exports = router;
