import React from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Rating,
  Chip,
  IconButton,
} from "@mui/material";
import { Favorite, FavoriteBorder } from "@mui/icons-material";

interface AnimeCardProps {
  anime: {
    id: string;
    title: string;
    cover_image: string;
    rating: number;
    episodes_count: number;
    status: string;
    genres: string[];
    year: number;
  };
  isFavorite?: boolean;
  onFavoriteToggle?: (id: string) => void;
}

export const AnimeCard: React.FC<AnimeCardProps> = ({
  anime,
  isFavorite = false,
  onFavoriteToggle,
}) => {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        transition: "all 0.3s ease",
        bgcolor: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        borderRadius: 3,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.1)",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 12px 24px rgba(0,0,0,0.3)",
          "& .anime-card-overlay": {
            opacity: 1,
          },
          "& .anime-card-media": {
            transform: "scale(1.1)",
          },
        },
      }}
    >
      <Box sx={{ position: "relative", overflow: "hidden" }}>
        <CardMedia
          component="img"
          height="400"
          image={anime.cover_image}
          alt={anime.title}
          className="anime-card-media"
          sx={{
            transition: "transform 0.6s ease",
          }}
        />
        <Box
          className="anime-card-overlay"
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 100%)",
            opacity: 0,
            transition: "opacity 0.3s ease",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            p: 3,
          }}
        >
          <Typography
            variant="body1"
            align="center"
            sx={{
              color: "grey.300",
              textShadow: "0 2px 4px rgba(0,0,0,0.3)",
            }}
          >
            {anime.episodes_count} Episodes
          </Typography>
        </Box>
      </Box>

      <CardContent
        sx={{
          flexGrow: 1,
          p: 3,
          "&:last-child": { pb: 3 },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          <Typography
            variant="h5"
            component={Link}
            to={`/anime/${anime.id}`}
            sx={{
              fontWeight: 800,
              color: "common.white",
              textDecoration: "none",
              transition: "color 0.2s ease",
              textShadow: "0 2px 4px rgba(0,0,0,0.2)",
              "&:hover": {
                color: "primary.main",
              },
            }}
          >
            {anime.title}
          </Typography>
          {onFavoriteToggle && (
            <IconButton
              size="small"
              onClick={(e) => {
                e.preventDefault();
                onFavoriteToggle(anime.id);
              }}
              sx={{
                color: isFavorite ? "error.main" : "grey.400",
                transition: "all 0.2s ease",
                "&:hover": {
                  transform: "scale(1.2)",
                },
              }}
            >
              {isFavorite ? <Favorite /> : <FavoriteBorder />}
            </IconButton>
          )}
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2,
          }}
        >
          <Rating
            value={anime.rating}
            precision={0.1}
            size="small"
            readOnly
            sx={{
              "& .MuiRating-icon": {
                color: "primary.main",
              },
            }}
          />
          <Typography
            variant="body2"
            sx={{
              ml: "auto",
              color: "grey.400",
              fontWeight: "bold",
            }}
          >
            {anime.year}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          {anime.genres.map((genre) => (
            <Chip
              key={genre}
              label={genre}
              size="small"
              sx={{
                bgcolor: "rgba(255,255,255,0.1)",
                color: "grey.300",
                fontWeight: "bold",
                backdropFilter: "blur(4px)",
                "&:hover": {
                  bgcolor: "rgba(255,255,255,0.2)",
                },
              }}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};
