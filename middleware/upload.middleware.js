/*This image upload section cannot be used directly as I did not upgrade my storage.
 However, I just add this script just to understand how upload an image working in backend.*/
const multer = require("multer");
const storage = multer.memoryStorage();
const upload = multer({storage});

module.exports= { upload };
