const bcrypt = require("bcryptjs");
const User = require('../models/User.js');
const Song = require('../models/Song.js');

const migrateData = async () => {
  try {
    // Check if data already exists
    const userCount = await User.countDocuments();
    const songCount = await Song.countDocuments();

    if (userCount === 0 && songCount === 0) {
      console.log('Starting migration...');

      const hashedPassword = await bcrypt.hash("Password", 10);

      // Create demo user
      const demoUser = new User({
        username: "User",
        password: hashedPassword,
        active: false,
      });

      await demoUser.save();

      // use the saved user directly
      const demoSong1 = new Song({
        title: 'Demo Song',
        artist: 'Sample Artist',
        audio: 'uploads/audio/song1.mp3',
        thumbnail: 'uploads/thumbnails/1.jpg',
        uploader: demoUser._id
      });

      const demoSong2 = new Song({
        title: 'Second Track',
        artist: 'Another Artist',
        audio: 'uploads/audio/song2.mp3',
        thumbnail: 'uploads/thumbnails/2.jpg',
        uploader: demoUser._id
      });

      await Promise.all([demoSong1.save(), demoSong2.save()]);

      // demoUser.likedSongs = [demoSong1._id];
      // await demoUser.save();


      console.log('Migration completed successfully!');
    } else {
      console.log('Data already exists, skipping migration.');
    }
  } catch (error) {
    console.error('Migration error:', error);
  }
};

module.exports = migrateData;