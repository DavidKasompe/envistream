import React, { useState, useEffect } from "react";
import { api } from "../services/api";
import {
  Box,
  Container,
  Typography,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { AnimeCard } from "../components/AnimeCard";
import { Pagination } from "../components/Pagination";
import { GenreFilter } from "../components/GenreFilter";
import { SearchBar } from "../components/SearchBar";
import AnimeCardSkeleton from "../components/AnimeCardSkeleton";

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

const SORT_OPTIONS = [
  { value: "popularity", label: "Most Popular" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
];

export default function Browse() {
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("popularity");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  const fetchAnime = async () => {
    try {
      setLoading(true);
      let url = "/anime/";

      if (searchQuery) {
        url = `/anime/search/?keyword=${searchQuery}`;
      } else if (selectedGenres.length > 0) {
        url = `/anime/by_genre/?genres=${selectedGenres.join(",")}`;
      }

      url += `?page=${currentPage}&sort=${sortBy}`;

      const response = await api.get(url);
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
  }, [currentPage, selectedGenres, sortBy, searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchAnime();
  };

  const handleGenreToggle = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
    setCurrentPage(1);
  };

  const handleFavoriteToggle = (animeId: string) => {
    setFavorites((prev) =>
      prev.includes(animeId)
        ? prev.filter((id) => id !== animeId)
        : [...prev, animeId]
    );
  };

  if (error) {
    return <div className="text-red-500 text-center">{error}</div>;
  }

  return (
    <Box
      sx={{
        bgcolor: "background.default",
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 100%)",
      }}
    >
      <Container sx={{ py: 6 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="h2"
              gutterBottom
              sx={{
                fontWeight: 900,
                fontSize: { xs: "2rem", md: "3rem" },
                background: "linear-gradient(45deg, #fff, #e0e0e0)",
                backgroundClip: "text",
                textFillColor: "transparent",
                textShadow: "0 2px 4px rgba(0,0,0,0.2)",
                mb: 2,
              }}
            >
              Browse Anime
            </Typography>
            <Typography
              color="grey.400"
              sx={{
                fontSize: "1.2rem",
                maxWidth: 600,
                lineHeight: 1.6,
              }}
            >
              Discover your next favorite anime series from our extensive
              collection
            </Typography>
          </Box>
        </motion.div>

        {/* Search and Filter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Box
            sx={{
              mb: 6,
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 2,
            }}
          >
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={handleSearch}
              placeholder="Search anime..."
            />
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                label="Sort By"
                onChange={(e) => setSortBy(e.target.value)}
                sx={{
                  bgcolor: "rgba(255,255,255,0.05)",
                  backdropFilter: "blur(10px)",
                  "&:hover, &.Mui-focused": {
                    bgcolor: "rgba(255,255,255,0.1)",
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "primary.main",
                    },
                  },
                }}
              >
                {SORT_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </motion.div>

        {/* Genre Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <GenreFilter
            selectedGenres={selectedGenres}
            onGenreToggle={handleGenreToggle}
          />
        </motion.div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {loading ? (
            <Grid container spacing={3}>
              {[...Array(12)].map((_, index) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <AnimeCardSkeleton height={400} />
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Grid container spacing={3}>
                {animeList.map((anime, index) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={anime.id}>
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <AnimeCard
                        anime={anime}
                        isFavorite={favorites.includes(anime.id)}
                        onFavoriteToggle={handleFavoriteToggle}
                      />
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pagination */}
        {!loading && (
          <Box
            sx={{
              mt: 6,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </Box>
        )}

        {/* No Results */}
        {!loading && animeList.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              py: 12,
            }}
          >
            <Typography
              variant="h4"
              gutterBottom
              sx={{
                fontWeight: 800,
                color: "grey.400",
                textShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            >
              No results found
            </Typography>
            <Typography color="grey.500" sx={{ fontSize: "1.1rem" }}>
              Try adjusting your search or filters
            </Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
}
