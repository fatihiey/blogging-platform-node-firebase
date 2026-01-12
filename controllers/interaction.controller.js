// handles features for likes and comments for a blog post

const {
    getFirestore,
    doc,
    updateDoc,
    arrayUnion,
    increment
} = require("firebase/firestore");

//use db from firebase.js
const { db } = require("../config/firebase");

// POST for likes
const likeBlog = async (req, res) => {
    const { blogId }= req.body;
    const blogRef = doc(db, "Blogs", blogId);
    await updateDoc(blogRef, {
        likes: increment(1)
    });

    res.redirect("/main");
};

//POST for comment

const addComment = async (req,res) =>{
    const { blogId, comment} = req.body;

    const blogRef = doc(db, "Blogs", blogId);
    await updateDoc(blogRef, {
        comments: arrayUnion(comment)
    });

    res.redirect("/main");
};
module.exports = { likeBlog, addComment};