const multer = require("multer");
const crypto = require("crypto");
const path = require("path");

// Disk Storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'src/public/images/upload'); // make sure this folder exists
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(12, function (err, name) {
      if (err) return cb(err);

      const fn = name.toString("hex") + path.extname(file.originalname);
      cb(null, fn); // ✅ use inside the callback
    });
  }
});

// Export storage variable
const upload = multer({ storage: storage });

module.exports = upload;
