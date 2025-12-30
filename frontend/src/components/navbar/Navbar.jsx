import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../../api/api";
import { usePlayer } from "../../context/PlayerContext";
import { useUser } from "../../context/UserContext";
import AddSongForm from "../forms/AddSongForm";

const Navbar = () => {
  const [showAddModal, setShowAddModal] = useState(false);

const handleAddSong = () => {
  setShowAddModal(true);
};

  const navigate = useNavigate()
  const { user, logout } = useUser();
  const { searchSongs, searchQuery, pauseSong } = usePlayer();
  const [inputValue, setInputValue] = useState("");

  // Sync input with searchQuery from context
  useEffect(() => {
    setInputValue(searchQuery || "");
  }, [searchQuery]);

  const handleSearch = (e) => {
    const value = e.target.value;
    setInputValue(value);
    searchSongs(value); // Call search function from context
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      pauseSong()
      logout();           // user context
      toast.success("Logged Out");
      navigate("/login");
    } catch (err) {
      toast.error("Logout failed");
    }
  };


  return (
    <header className="h-16 bg-black flex items-center px-4 justify-between">
      {/* Left */}
      <div className="flex items-center gap-4">
        <div className="text-white font-bold text-lg">
          <img src="/spotify.png" alt="Spotify" className="h-8 w-8" />
        </div>

        <div className="text-white font-bold text-sm">
          {user && <span>Hi, {user?.username}</span>}
        </div>
      </div>
      {/* middle  */}
      <div className="flex items-center gap-2">
        <div className="text-white font-bold text-lg bg-[#242424] rounded-full p-2" onClick={() => navigate('/')}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
        </div>
        <div className="flex items-center bg-[#242424] rounded-full px-4 py-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 text-gray-400">
            <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
          </svg>
          <input
            type="text"
            placeholder="What do you want to play?"
            className="bg-transparent outline-none text-white ml-2 text-sm w-64"
            value={inputValue}
            onChange={handleSearch}
          />

        </div>
      </div>
      {/* Right */}
      <div className="flex items-center gap-3 font-bold">
         {
            user && user.active &&<span className=" text-white text-sm" onClick={handleAddSong}>Add Song</span>
         }
         <button className="bg-white text-black px-4 py-1 rounded-full text-sm">
          {
            user && user.active ? (
              <span onClick={handleLogout}>Log Out</span>
            ) : (
              <Link to="/login">Sign In</Link>
            )
          }
        </button>
      </div>

      {showAddModal && <AddSongForm onClose={() => setShowAddModal(false)}/>}

    </header>
  );
};

export default Navbar;
