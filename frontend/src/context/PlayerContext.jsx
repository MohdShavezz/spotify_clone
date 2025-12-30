import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useUser } from "./UserContext";
import toast from "react-hot-toast";
import { fetchSongs } from "../api/api";

// const dummySongs = [
//   {
//     _id: "1",
//     title: "Demo Song",
//     artist: "Sample Artist",
//     audio: "/songs/song1.mp3",
//     thumbnail: "/song_thumbnail/1.jpg"
//   },
//   {
//     _id: "2",
//     title: "Second Track",
//     artist: "Another Artist",
//     audio: "/songs/song2.mp3",
//     thumbnail: "/song_thumbnail/2.jpg"
//   }
// ];

const PlayerContext = createContext();

const SERVER_URL = "http://localhost:5000";

export const PlayerProvider = ({ children }) => {
  const audioRef = useRef(new Audio());
  const { toggleLike, user } = useUser();
  const [songs, setSongs] = useState([]);
  
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [refreshOnUploadSong, setRefreshOnUploadSong] = useState(false);
  //SEARCH SONG
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  //RECENTLY PLAYED
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);

  useEffect(() => {
    const loadSongs = async () => {
      try {
        const data = await fetchSongs();
        const resolvedSongs = data.map(song => ({ //supports BOTH local + Cloudinary
          ...song,
          audio: song.audio.startsWith("http")
            ? song.audio
            : `${SERVER_URL}/${song.audio}`,
          thumbnail: song.thumbnail.startsWith("http")
            ? song.thumbnail
            : `${SERVER_URL}/${song.thumbnail}`,
        }));

        setSongs(resolvedSongs);
      } catch (err) {
        console.log(err)
        toast.error("Failed to load songs");
      }
    };
    loadSongs();
  }, [refreshOnUploadSong]);


  // Search function
  const searchSongs = (query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const filtered = songs.filter(song =>
      song.title.toLowerCase().includes(query.toLowerCase()) ||
      song.artist.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(filtered);
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
  };

  const playSong = (song, isCurrentlyPlaying = null) => {
    if (!song) return;

    if (isCurrentlyPlaying) {
      togglePlay();
      return
    } else {
      // Stop current audio first
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      // Set new source
      audioRef.current.src = song.audio;

      // Handle async play
      const playPromise = audioRef.current.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setCurrentSong(song);
            setIsPlaying(true);
            // UPDATE RECENTLY PLAYED HERE
            setRecentlyPlayed(prev => {
              const filtered = prev.filter(s => s._id !== song._id);
              const updated = [song, ...filtered].slice(0, 6);
              localStorage.setItem(
                "recentlyPlayed",
                JSON.stringify(updated)
              );
              return updated;
            });

          })
          .catch(error => {
            console.log("Playback failed:", error);
            // Handle error gracefully
          });
      }
    }
  };

  useEffect(() => {
    if (currentSong && currentSong.audio) {
      audioRef.current.src = currentSong.audio;
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log("Autoplay failed:", error);
            setIsPlaying(false);
          });
        }
      }
    }
  }, [currentSong]);

  const playNext = () => {
    const currentIndex = songs.findIndex(song => song._id === currentSong._id);
    const nextIndex = (currentIndex + 1) % songs.length;
    playSong(songs[nextIndex]);
  };

  const playPrevious = () => {
    const currentIndex = songs.findIndex(song => song._id === currentSong._id);
    const previousIndex = (currentIndex - 1 + songs.length) % songs.length;
    playSong(songs[previousIndex]);
  };

  const togglePlay = () => {
    if (!currentSong) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const pauseSong = () => {
    if (!currentSong) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(!isPlaying);
    }
  };

  const handleToggleLike = (song) => {
    if (user == null || !user?.active) {
      toast.error("Login First!!")
      return
    }
    toggleLike(song._id);
  };

  return (
    <PlayerContext.Provider
      value={{
        audioRef,
        currentSong,
        isPlaying,
        playSong,
        playNext,
        playPrevious,
        togglePlay,
        toggleLike: handleToggleLike,
        dummySongs: songs,
        // isSongLiked, 
        searchSongs,
        searchResults,
        searchQuery,
        clearSearch,
        recentlyPlayed,
        pauseSong,
        setRefreshOnUploadSong
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => useContext(PlayerContext);