const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary.js");

const storage = new CloudinaryStorage({
  cloudinary,
  params: (req, file) => {
    let folder = "";
    let resourceType = "auto";

    if (file.fieldname === "audio") {
      folder = "songs/audio";
      resourceType = "video"; // audio files are treated as video
    }

    if (file.fieldname === "thumbnail") {
      folder = "songs/thumbnails";
      resourceType = "image";
    }

    return { // return is consumed by multer-storage-cloudinary, not by your code
      folder,
      resource_type: resourceType,
      public_id: `${Date.now()}-${file.originalname.split(".")[0]}`
    };
  },
});

const upload = multer({ storage });
module.exports = upload;
