const express = require("express");
const router = express.Router();
const comicController = require("../controllers/comicController");

//首頁 (以及keyword搜尋)
router.get("/", comicController.index);

//新增紀錄 頁面
router.get("/new", comicController.new);

//接收新紀錄並建立
router.post("/", comicController.create);

//單個漫畫頁面
router.get("/:id", comicController.show);

//單個漫畫(id) 更改紀錄頁面
router.get("/:id/edit", comicController.edit);

//單個漫畫(id) 更改紀錄
router.put("/:id", comicController.update);

//刪除漫畫(id) 紀錄
router.delete("/:id", comicController.destroy);

module.exports = router;
