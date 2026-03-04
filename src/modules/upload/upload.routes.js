const express = require('express');
const router = express.Router();
const multer = require('multer'); // IMPORTANT: Must be here for 'instanceof'
const upload = require('./upload.middleware');

router.post('/', (req, res) => {
  upload(req, res, function (err) {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ message: `Multer Error: ${err.message}` });
    }
    // ... rest of your code
    res.json({ message: "Success!", file: req.file });
  });
});

module.exports = router;