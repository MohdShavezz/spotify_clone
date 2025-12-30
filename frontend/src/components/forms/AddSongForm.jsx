import { useState } from "react";
import toast from "react-hot-toast";
import { uploadSong } from "../../api/api";
import { usePlayer } from "../../context/PlayerContext";
import { useUser } from "../../context/UserContext";

const AddSongForm = ({ onClose }) => {
    const { setRefreshOnUploadSong } = usePlayer();
    const { user } = useUser()

    const [title, setTitle] = useState("");
    const [artist, setArtist] = useState("");
    const [audio, setAudio] = useState(null);
    const [thumbnail, setThumbnail] = useState(null);
    const [uploading, setUploading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !artist || !audio || !thumbnail) {
            toast.error("All fields required");
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("artist", artist);
        formData.append("audio", audio);
        formData.append("thumbnail", thumbnail);
        formData.append("uploader", user.user_id);

        try {
            setUploading(true)
            const newSong = await uploadSong(formData, user.token);
            setUploading(false)
            setRefreshOnUploadSong(pre => !pre)
            toast.success("Song uploaded");
            onClose();
        } catch {
            setUploading(false)
            toast.error("Upload failed");
        }
    };

    
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#121212] p-6 rounded-lg w-96">
        <h2 className="text-white font-bold mb-4">Add Song</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            className="p-2 rounded"
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="p-2 rounded"
            placeholder="Artist"
            onChange={(e) => setArtist(e.target.value)}
          />
          {/* Audio */}
          <div className="flex items-center gap-3">
            <label className="cursor-pointer bg-[#242424] text-white px-3 py-1 rounded text-sm">
              Choose Song
              <input
                type="file"
                accept="audio/*"
                onChange={(e) => setAudio(e.target.files[0])}
                className="hidden"
              />
            </label>
            {audio && (
              <span className="text-xs text-gray-300 max-w-28 truncate">
                🎵 {audio.name}
              </span>
            )}
          </div>
          {/* Thumbnail */}
          <div className="flex items-center gap-3">
            <label className="cursor-pointer bg-[#242424] text-white px-3 py-1 rounded text-sm">
              Choose Thumbnail
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setThumbnail(e.target.files[0])}
                className="hidden"
              />
            </label>
            {thumbnail && (
              <span className="text-xs text-gray-300 max-w-28 truncate">
                🖼 {thumbnail.name}
              </span>
            )}
          </div>
          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-white text-black px-4 py-1 rounded"
              disabled={uploading}
            >
              {uploading ? "Uploading..." : "Upload"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSongForm;
