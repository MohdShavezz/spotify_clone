const mongoose = require('mongoose');

const SongSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  artist: {
    type: String,
    required: true,
    trim: true
  },
  audio: {
    type: String,
    required: true
  },
  thumbnail: {
    type: String,
    required: true
  },
  // duration: {
  //   type: Number,
  //   default: 0
  // },
  uploader: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Song', SongSchema);