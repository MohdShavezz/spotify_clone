import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };
  const logout = () => {
    setUser(null);
    localStorage.clear("user");
  };

  const toggleLike = (songId) => {
    setUser(prevUser => {
      const isLiked = prevUser.liked.includes(songId);
      const updatedLiked = isLiked
        ? prevUser.liked.filter(id => id !== songId)
        : [...prevUser.liked, songId];
        
      return {
        ...prevUser,
        liked: updatedLiked
      };
    });
  };

  const isSongLiked = songId => user?.liked?.includes(songId);

  return (
    <UserContext.Provider
      value={{
        user,
        toggleLike,
        isSongLiked,
        login, 
        logout
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);