import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import HomeLayout from "./layouts/HomeLayout";
import LikedSongsPage from "./pages/LikedSongsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeLayout />}>
        <Route index element={<Home />} />
        <Route path="/likedsongs" element={<LikedSongsPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
};

export default App;