"use client";

import { useRef, useState } from "react";

export default function UploadMovie() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [movie, setMovie] = useState<File | null>(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setMovie(file);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
      return `${(bytes / 1024).toFixed(2)} KB`;
    if (bytes < 1024 * 1024 * 1024)
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;

    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  };

  return (
    <div className="space-y-4">
      <button
        onClick={handleButtonClick}
        className="bg-blue-600 hover:bg-blue-700 rounded-xl p-5 text-xl font-semibold transition w-full"
      >
        📂 Upload Movie
      </button>

      <input
        type="file"
        accept=".mp4,.mkv,.avi,.mov"
        ref={fileInputRef}
        onChange={handleFileChange}
        hidden
      />

      {movie && (
        <div className="rounded-xl border border-gray-700 bg-zinc-900 p-5 text-left">
          <h2 className="text-xl font-bold mb-3">
            🎬 Selected Movie
          </h2>

          <p>
            <strong>Name:</strong> {movie.name}
          </p>

          <p>
            <strong>Size:</strong> {formatFileSize(movie.size)}
          </p>

          <p>
            <strong>Type:</strong> {movie.type}
          </p>

          <div className="mt-4 rounded-lg bg-green-600 px-4 py-2 text-center font-semibold">
            ✅ Ready for AI Analysis
          </div>
        </div>
      )}
    </div>
  );
}