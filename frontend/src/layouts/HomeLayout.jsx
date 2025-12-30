import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import Sidebar from "../components/sidebar/Sidebar";
import Player from "../components/player/Player";
import Footer from "../components/footer/Footer";

const HomeLayout = () => {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-gradient-to-b from-[#1f1f1f] to-black p-6 overflow-y-auto">
          <div className="min-h-[90vh]">
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>
      <Player />
    </div>
  );
};

export default HomeLayout;