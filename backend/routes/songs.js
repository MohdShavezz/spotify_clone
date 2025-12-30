const express = require('express');
const router = express.Router();
const Song = require('../models/Song.js');
const upload = require("../middlewares/cloudinaryUpload.js");
const authMiddleware = require('../middlewares/authMiddleware.js');

// Get all songs
router.get('/', async (req, res) => {
  try {
    const songs = await Song.find().populate('uploader', 'username');
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Upload song
router.post(
  '/upload',
   authMiddleware,
  upload.fields([
    { name: 'audio', maxCount: 1 },
    { name: 'thumbnail', maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      if (!req.files?.audio || !req.files?.thumbnail) {
        return res.status(400).json({ error: "Files missing" });
      }

      const { title, artist, uploader } = req.body;

      const audioUrl = req.files.audio[0].path;       // Cloudinary URL
      const thumbnailUrl = req.files.thumbnail[0].path;

      const song = new Song({
        title,
        artist,
        audio: audioUrl,
        thumbnail: thumbnailUrl,
        uploader
      });

      await song.save();
      res.json(song);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Server error' });
    }
  }
);

module.exports = router;