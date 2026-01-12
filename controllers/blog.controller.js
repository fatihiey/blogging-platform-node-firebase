//create & read blog posts 

//import firestore function from the firebase library
const { 
    getDocs, 
    collection, 
    query,
    orderBy
}=require("firebase/firestore");
const { getStorage,ref,uploadBytes,getDownloadURL } = require("firebase/storage");
const { db, firebaseApp } = require ("../config/firebase");

const storage = getStorage(firebaseApp);

const getHomePage =async(req,res) => {
    const blogs =[];

    const q = query(
        collection(db, "Blogs"),
        orderBy("createdAt", "desc")
    );
    const snapshot = await getDocs(q);

    snapshot.forEach(doc => {
        blogs.push({ id:doc.id, ...doc.data()});

    });

    res.render("home", {blogs});

};

//POST : To create blog
const createBlogPost = async (req,res) =>{
    const { title, content } = req.body;
    let imageUrl = "";

    if (req.file){
        const storageRef = ref(
            storage,
            `blogs/${Date.now()}-${req.file.originalname}`
        );

        await uploadBytes(storageRef, req.file.buffer, {
            contentType: req.file.mimetype
        });
        imageUrl = await getDownloadURL(storageRef);
    }
    await addDoc(collection(db, "Blogs"), {
        title,
        content,
        imageUrl,
        likes: 0,
        comments: [],
        createdAt: new Date()
    });

    res.redirect("/main");

};

// GET /create
const showCreatePostPage = (req, res) => {
  res.render("create_post");
};


module.exports = { getHomePage, createBlogPost, showCreatePostPage};