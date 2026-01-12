// URLs for blogs

const express = require("express");
const { getHomePage, createBlogPost, showCreatePostPage} =require("../controllers/blog.controller");
const { isAuthenticated }= require("../middleware/auth.middleware");
const { upload } = require("../middleware/upload.middleware");



const router=express.Router();


router.get("/main", isAuthenticated, getHomePage);
router.get("/create", isAuthenticated, showCreatePostPage);
router.post("/blog-created", isAuthenticated,upload.single("image"), createBlogPost);

module.exports=router;