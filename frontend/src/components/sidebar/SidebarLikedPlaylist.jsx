import { Link } from "react-router-dom";
import { usePlayer } from "../../context/PlayerContext";
import { useUser } from "../../context/UserContext";

const SidebarLikedPlaylist = () => {

  const { user } = useUser()
  const { dummySongs } = usePlayer()
  const likedSongsCount = user?.liked?.length || 0;

  // Get first 3 liked songs for preview
  const likedSongsPreview = dummySongs
    .filter(song => user?.liked?.includes(song._id))
    .slice(0, 3);
  return (
    <Link to="/likedsongs" className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 rounded-md p-4 flex flex-col justify-end h-48 relative overflow-hidden group hover:bg-gradient-to-br hover:from-indigo-800 hover:via-purple-800 hover:to-pink-800 transition-all duration-300 cursor-pointer mb-4">
      {/* Gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Heart icon */}
        <div className="mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-md flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
              <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
            </svg>

          </div>
        </div>

        {/* Text content */}
        <h3 className="text-2xl font-bold mb-2">Liked Songs</h3>
        <p className="text-sm text-gray-300">
          Playlist • {likedSongsCount} {likedSongsCount === 1 ? 'song' : 'songs'}
        </p>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-2 right-2 opacity-20">
        <div className="flex space-x-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-8 h-8 bg-white/30 rounded-full"></div>
          ))}
        </div>
      </div>

      {likedSongsPreview.length > 0 && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center space-x-2">
            {likedSongsPreview.map((song, index) => (
              <div key={index} className="w-8 h-8 rounded overflow-hidden flex-shrink-0">
                <img
                  src={song.thumbnail || "/song_thumbnail/default.jpg"}
                  alt={song.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {likedSongsCount > 3 && (
              <span className="text-xs text-gray-300">+{likedSongsCount - 3} more</span>
            )}
          </div>
        </div>
      )}
    </Link>
  );
};

export default SidebarLikedPlaylist;