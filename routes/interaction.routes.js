//URLs for likes & comments

const express = require("express");
const { likeBlog, addComment } = require("../controllers/interaction.controller");



const router =express.Router();

router.post("/like", likeBlog);
router.post("/comment", addComment);

module.exports=router;