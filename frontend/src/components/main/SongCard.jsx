import { usePlayer } from "../../context/PlayerContext";

const SongCard = ({ song }) => {
  const { 
    playSong, 
    currentSong,
    isPlaying 
  } = usePlayer();

  const isCurrentlyPlaying = (songId) => {
    return currentSong && currentSong._id === songId && isPlaying;
  };

  const handlePlaySong = () => {
    playSong(song,isCurrentlyPlaying(song._id));
  };

  const handleButtonClick = (e) => {
    e.stopPropagation();
    handlePlaySong();
  };


  return (
    <div
      className="bg-[#181818] p-4 rounded-lg hover:bg-[#282828] cursor-pointer transition-all duration-300 group relative"
      onClick={handlePlaySong}
    >
       {/* Currently playing indicator */}
      {isCurrentlyPlaying(song._id) && (
        <div className="absolute top-2 left-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
      )}      
      {/* Image Container with Hover Play Button */}
      <div className="relative mb-3">
        <img
          src={song.thumbnail || "/song_thumbnail/default.jpg"}
          alt={song.title}
          className={`h-40 w-full object-cover rounded`}
        />
        
        {/* Hover Play Button */}
        <button 
          className={`absolute right-2 bottom-2 w-12 h-12 ${
            isCurrentlyPlaying(song._id) ? 'bg-green-600' : 'bg-green-500'
          } rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 hover:scale-105 hover:bg-green-400`}
          onClick={handleButtonClick}
        >
          {isCurrentlyPlaying(song._id) ? (
            // Pause icon
            <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          ) : (
            // Play icon
            <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Dark overlay on image hover */}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 rounded transition-opacity duration-300"></div>
      </div>

      <h3 className="text-white text-sm font-semibold truncate">
        {song.title}
      </h3>
      <p className="text-gray-400 text-xs mt-1 truncate">
        {song.artist}
      </p>     
    </div>
  );
};

export default SongCard;