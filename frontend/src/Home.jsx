import RecentlyPlayed from './components/main/RecentlyPlayed';
import SearchSongs from './components/main/SearchSongs';
import TrendingSongs from './components/main/TrendingSongs';
import { usePlayer } from './context/PlayerContext';

const Home = () => {
  const { searchResults, searchQuery } = usePlayer();

  if (searchQuery.length>0 || searchResults.length > 0) {
    return <SearchSongs />;
  }

  return (
    <div>
      <section className="mb-10">
        <h2 className="text-white text-2xl font-bold mb-6">
          Trending Songs
        </h2>
        <TrendingSongs />
      </section>
      <section>
        <h2 className="text-white text-2xl font-bold mb-6">
          Recently Played
        </h2>
        <RecentlyPlayed />
      </section>
    </div>
  );
};

export default Home;