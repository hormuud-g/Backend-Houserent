exports.uploadFile = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'Please upload a file' });
    }

    // You can add logic here to save the file path to MongoDB
    res.status(200).json({
        message: 'File uploaded successfully!',
        file: {
            name: req.file.filename,
            path: req.file.path,
            size: req.file.size
        }
    });
};