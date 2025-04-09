import React, { useState, useEffect } from "react";
import axios from "axios";
import { AnimeCard } from "./AnimeCard";
import { Pagination } from "./Pagination";
import { GenreFilter } from "./GenreFilter";

interface Anime {
  id: string;
  title: string;
  cover_image: string;
  rating: number;
  episodes_count: number;
  status: string;
}

export const AnimeList: React.FC = () => {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchAnime = async () => {
    try {
      setLoading(true);
      let url = "/api/anime/";

      if (searchQuery) {
        url = `/api/anime/search/?keyword=${searchQuery}`;
      } else if (selectedGenre) {
        url = `/api/anime/by_genre/?genre=${selectedGenre}`;
      }

      url += `?page=${currentPage}`;

      const response = await axios.get(url);
      setAnimeList(response.data.results || response.data);
      setTotalPages(response.data.total_pages || 1);
    } catch (err) {
      setError("Failed to fetch anime list");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnime();
  }, [currentPage, selectedGenre, searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchAnime();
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
      <div className="mb-8">
        <form onSubmit={handleSearch} className="flex gap-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search anime..."
            className="flex-1 p-2 border rounded-lg"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Search
          </button>
        </form>
      </div>

      <div className="mb-8">
        <GenreFilter
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {animeList.map((anime) => (
          <AnimeCard key={anime.id} anime={anime} />
        ))}
      </div>

      <div className="mt-8">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};
