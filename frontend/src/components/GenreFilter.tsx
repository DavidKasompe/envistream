import React from "react";
import { Chip, Box } from "@mui/material";

interface GenreFilterProps {
  selectedGenres: string[];
  onGenreToggle: (genre: string) => void;
}

const GENRES = [
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Slice of Life",
  "Sports",
  "Supernatural",
  "Thriller",
];

export const GenreFilter: React.FC<GenreFilterProps> = ({
  selectedGenres,
  onGenreToggle,
}) => {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 3 }}>
      {GENRES.map((genre) => (
        <Chip
          key={genre}
          label={genre}
          onClick={() => onGenreToggle(genre)}
          color={selectedGenres.includes(genre) ? "primary" : "default"}
          sx={{
            bgcolor: selectedGenres.includes(genre)
              ? "primary.main"
              : "rgba(255,255,255,0.1)",
            color: selectedGenres.includes(genre) ? "white" : "grey.300",
            "&:hover": {
              bgcolor: selectedGenres.includes(genre)
                ? "primary.dark"
                : "rgba(255,255,255,0.2)",
            },
          }}
        />
      ))}
    </Box>
  );
};
