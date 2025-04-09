import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Chip,
  Rating,
  Button,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { PlayArrow, Add, Share } from "@mui/icons-material";
import { motion } from "framer-motion";
import { handleImageError, fallbackImages } from "../utils/image";

interface Episode {
  id: number;
  number: number;
  title: string;
  thumbnail: string;
}

interface AnimeDetails {
  id: number;
  title: string;
  coverImage: string;
  bannerImage: string;
  description: string;
  genres: string[];
  rating: number;
  releaseYear: number;
  status: string;
  episodes: Episode[];
}

const AnimeDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [anime, setAnime] = useState<AnimeDetails>({
    id: 1,
    title: "The Rising of the Shield Hero",
    coverImage: fallbackImages.poster,
    bannerImage: fallbackImages.banner,
    description:
      "Iwatani Naofumi, a run-of-the-mill otaku, finds a book in the library that summons him to another world. He is tasked with joining three other summoned heroes in fighting inter-dimensional hordes of monsters, known as Waves.",
    genres: ["Action", "Adventure", "Fantasy", "Isekai"],
    rating: 4.5,
    releaseYear: 2019,
    status: "Ongoing",
    episodes: [
      {
        id: 1,
        number: 1,
        title: "The Shield Hero",
        thumbnail: fallbackImages.thumbnail,
      },
      {
        id: 2,
        number: 2,
        title: "The Slave Girl",
        thumbnail: fallbackImages.thumbnail,
      },
      // Add more episodes as needed
    ],
  });

  return (
    <Box>
      {/* Banner Section */}
      <Box
        sx={{
          height: "70vh",
          position: "relative",
          background: `linear-gradient(to bottom, rgba(20,20,20,0.5) 0%, rgba(20,20,20,1) 100%),
                      url(${anime.bannerImage || fallbackImages.banner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "flex-end",
        }}
      >
        <Container sx={{ mb: 4 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={3}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Box
                  component="img"
                  src={anime.coverImage}
                  alt={anime.title}
                  onError={(e) => handleImageError(e)}
                  sx={{
                    width: "100%",
                    borderRadius: 2,
                    boxShadow: "0 0 20px rgba(0,0,0,0.5)",
                  }}
                />
              </motion.div>
            </Grid>
            <Grid item xs={12} md={9}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Typography variant="h2" component="h1" gutterBottom>
                  {anime.title}
                </Typography>
                <Box sx={{ mb: 2 }}>
                  {anime.genres.map((genre) => (
                    <Chip
                      key={genre}
                      label={genre}
                      sx={{ mr: 1, mb: 1 }}
                      variant="outlined"
                    />
                  ))}
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Rating value={anime.rating} readOnly precision={0.5} />
                  <Typography variant="body2" sx={{ ml: 1 }}>
                    {anime.rating}/5
                  </Typography>
                  <Typography variant="body2" sx={{ ml: 2 }}>
                    {anime.releaseYear} • {anime.status}
                  </Typography>
                </Box>
                <Typography variant="body1" paragraph>
                  {anime.description}
                </Typography>
                <Box sx={{ mt: 3 }}>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<PlayArrow />}
                    sx={{ mr: 2 }}
                  >
                    Watch Now
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<Add />}
                    sx={{ mr: 2 }}
                  >
                    Add to List
                  </Button>
                  <Button variant="outlined" size="large" startIcon={<Share />}>
                    Share
                  </Button>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Episodes Section */}
      <Container sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          Episodes
        </Typography>
        <Grid container spacing={2}>
          {anime.episodes.map((episode) => (
            <Grid item xs={12} sm={6} md={4} key={episode.id}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
              >
                <Box
                  sx={{
                    position: "relative",
                    cursor: "pointer",
                    overflow: "hidden",
                    borderRadius: 2,
                    bgcolor: "background.paper",
                  }}
                >
                  <Box
                    component="img"
                    src={episode.thumbnail}
                    alt={`Episode ${episode.number}`}
                    onError={(e) => handleImageError(e)}
                    sx={{
                      width: "100%",
                      height: "auto",
                      display: "block",
                    }}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 2,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 100%)",
                    }}
                  >
                    <Typography variant="subtitle1">
                      Episode {episode.number}
                    </Typography>
                    <Typography variant="body2">{episode.title}</Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default AnimeDetails;
