import LikedSongsList from "../components/main/LikedSongsList";
import SearchSongs from "../components/main/SearchSongs";
import { usePlayer } from "../context/PlayerContext";

const LikedSongsPage = () => {
  const { searchResults, searchQuery } = usePlayer();

  if (searchQuery.length>0 || searchResults.length > 0) {
    return <SearchSongs />;
  }

  return (
        <section>
          <h2 className="text-white text-2xl font-bold mb-6">
            Liked Songs
          </h2>
          <LikedSongsList />
        </section>
  );
};

export default LikedSongsPage;