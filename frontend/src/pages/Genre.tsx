import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";
import { AnimeCard } from "../components/AnimeCard";
import { Pagination } from "../components/Pagination";

interface Anime {
  id: string;
  title: string;
  cover_image: string;
  rating: number;
  episodes_count: number;
  status: string;
  genres: string[];
  year: number;
}

export default function Genre() {
  const { genreName } = useParams<{ genreName: string }>();
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchAnimeByGenre = async () => {
      if (!genreName) return;

      try {
        setLoading(true);
        const response = await api.get(
          `/anime/by_genre/?genre=${genreName}&page=${currentPage}`
        );
        setAnimeList(response.data.results || response.data);
        setTotalPages(response.data.total_pages || 1);
      } catch (err) {
        setError("Failed to fetch anime by genre");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnimeByGenre();
  }, [genreName, currentPage]);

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
      <h1 className="text-3xl font-bold mb-8 capitalize">
        {genreName?.replace("-", " ")} Anime
      </h1>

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
}
