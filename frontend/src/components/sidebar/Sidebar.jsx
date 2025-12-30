import { useUser } from "../../context/UserContext";
import SidebarLikedPlaylist from "./SidebarLikedPlaylist";

const Sidebar = () => {
  const { user } = useUser()

  return (
    <aside className="bg-black text-white w-64 hidden md:flex flex-col p-4">
      {/* SidebarLikedPlaylist */}
      <nav className="space-y-3">
        {user && user.liked.length > 0 && user.active && <SidebarLikedPlaylist />}
      </nav>

      {/* Dummy Playlist box */}
      <div className="bg-[#242424] rounded-lg p-4">
        <h3 className="font-semibold text-sm">Create your first playlist</h3>
        <p className="text-xs text-gray-400 mt-1">
          It's easy, we'll help you
        </p>
        <button className="mt-3 bg-white text-black px-4 py-1 rounded-full text-sm flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Create playlist
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
