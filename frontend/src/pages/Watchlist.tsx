import React, { useState, useEffect } from "react";
import axios from "axios";
import { AnimeCard } from "../components/AnimeCard";
import { Pagination } from "../components/Pagination";

interface Anime {
  id: string;
  title: string;
  cover_image: string;
  rating: number;
  episodes_count: number;
  status: string;
  watch_status: string;
  episodes_watched: number;
}

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `/api/anime/watchlist/?page=${currentPage}`
        );
        setWatchlist(response.data.results || response.data);
        setTotalPages(response.data.total_pages || 1);
      } catch (err) {
        setError("Failed to fetch watchlist");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWatchlist();
  }, [currentPage]);

  const handleStatusChange = async (animeId: string, newStatus: string) => {
    try {
      await axios.post(`/api/anime/${animeId}/update_progress/`, {
        status: newStatus,
      });
      // Refresh the watchlist
      const response = await axios.get(
        `/api/anime/watchlist/?page=${currentPage}`
      );
      setWatchlist(response.data.results || response.data);
    } catch (err) {
      console.error("Failed to update watch status:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">Loading...</div>
    );
  }

  if (error) {
    return <div className="text-red-500 text-center">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Watchlist</h1>

      {watchlist.length === 0 ? (
        <div className="text-center text-gray-400">
          Your watchlist is empty. Start adding anime to track your progress!
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {watchlist.map((anime) => (
              <div key={anime.id} className="relative">
                <AnimeCard anime={anime} />
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 p-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-white">
                      {anime.episodes_watched}/{anime.episodes_count} episodes
                    </span>
                    <select
                      value={anime.watch_status}
                      onChange={(e) =>
                        handleStatusChange(anime.id, e.target.value)
                      }
                      className="text-sm bg-transparent text-white border border-white rounded px-1"
                    >
                      <option value="WATCHING">Watching</option>
                      <option value="COMPLETED">Completed</option>
                      <option value="ON_HOLD">On Hold</option>
                      <option value="DROPPED">Dropped</option>
                      <option value="PLAN_TO_WATCH">Plan to Watch</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </>
      )}
    </div>
  );
}
