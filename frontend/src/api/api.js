import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // change if needed
  withCredentials: true
});

//AUTH API
export const loginUser = async (data) => {
  const res = await API.post("/auth/login", data);
  return res.data;
};
export const registerUser = async (data) => {
  const res = await API.post("/auth/register", data);
  return res.data;
};
export const logoutUser = async () => {
  const res = await API.post("/auth/logout");
  return res.data;
};

// SONG API 
export const fetchSongs = async () => {
  const res = await API.get("/songs");
  return res.data;
};

export const uploadSong = async (formData, token) => {
  const res = await API.post("/songs/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
    withCredentials: true, // optional if you also use cookies
  });
  return res.data;
};

