// to register the user credentials
const express = require("express");
const jwt = require("jsonwebtoken");
const authentication = require("firebase/auth");
const { auth }= require("../config/firebase");

const router = express.Router();
// GET PAGES

//Show login page
router.get("/login", (req,res) => {
    res.render("login");
});

//show sign up page
router.get("/signup", (req,res) => {
    res.render("signup");
});

//POST ACTIONS

//SIGNUP
router.post("/register", async (req,res) => {
    const { email, password } = req.body;
    try{
        const userCredential = 
            await authentication.createUserWithEmailAndPassword(
                auth, 
                email, 
                password
            );
        const token = jwt.sign(
            { email : userCredential.user.email, 
              uid: userCredential.user.uid},
            process.env.JWT_AUTH_TOKEN
        );

        res.cookie("authentication_status", token, {
            httpOnly: true,
        });

        res.redirect("/main");
    } catch (err){
        res.render("signup", { error: err.message});
    }
});


//LOGIN
router.post("/login", async (req,res) => {
    const { email,password } = req.body;

    try{
        const userCredential=
            await authentication.signInWithEmailAndPassword(
                auth,
                email,
                password
            );
        const token = jwt.sign(
            {
                email: userCredential.user.email,
                uid: userCredential.user.uid
            },
            process.env.JWT_AUTH_TOKEN
        );

        res.cookie("authentication_status", token, {httpOnly: true });
        res.redirect("/main");

    }catch(err){
        res.render("login", {error: err.message});
    }
});


//logout
router.post("/logout", (req,res) => {
    res.clearCookie("authentication_status");
    res.redirect("/login");
});
module.exports = router;