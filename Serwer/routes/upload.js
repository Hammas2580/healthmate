const express = require('express');
const multer = require('multer');
const streamifier = require('streamifier');
const cloudinary = require('../utils/cloudinary');
const auth = require('../middleware/auth');
const File = require('../models/File');


const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();


router.post('/', auth, upload.single('file'), async (req, res) => {
try {
if (!req.file) return res.status(400).json({ message: 'No file uploaded' });


const streamUpload = (req) => {
return new Promise((resolve, reject) => {
const stream = cloudinary.uploader.upload_stream({ resource_type: 'auto' }, (error, result) => {
if (result) resolve(result);
else reject(error);
});
streamifier.createReadStream(req.file.buffer).pipe(stream);
});
};


const result = await streamUpload(req);
const fileDoc = new File({ userId: req.user._id, fileUrl: result.secure_url, fileType: req.body.fileType || 'Unknown' });
await fileDoc.save();


res.json({ file: fileDoc });
} catch (err) {
console.error(err);
res.status(500).json({ message: 'File upload failed' });
}
});


module.exports = router;