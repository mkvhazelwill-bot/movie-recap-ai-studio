
import UploadMovie from "@/components/UploadMovie";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-10">
      <h1 className="text-5xl font-bold mb-6">
        🎬 Movie Recap AI Studio
      </h1>

      <p className="text-gray-400 text-center max-w-2xl mb-12">
        Upload any movie and automatically generate transcripts,
        timestamps, scene changes, and keyword matches for YouTube
        recap editing.
      </p>

      <div className="grid gap-6 w-full max-w-md">
    
    <UploadMovie />

        <button className="bg-purple-600 hover:bg-purple-700 rounded-xl p-5 text-xl font-semibold transition">
          📝 Paste Script
        </button>

        <button className="bg-green-600 hover:bg-green-700 rounded-xl p-5 text-xl font-semibold transition">
          🔍 Search Keywords
        </button>

        <button className="bg-red-600 hover:bg-red-700 rounded-xl p-5 text-xl font-semibold transition">
          🎯 Generate Timeline
        </button>

      </div>
    </main>
  );
}