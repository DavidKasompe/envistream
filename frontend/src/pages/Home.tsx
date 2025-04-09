import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  IconButton,
  useTheme,
  alpha,
  Chip,
  Tooltip,
  Zoom,
  CircularProgress,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Rating,
  Stack,
} from "@mui/material";
import {
  PlayArrow,
  Add,
  Info,
  NavigateBefore,
  NavigateNext,
  VolumeUp,
  VolumeOff,
  PlayCircle,
  Star,
  AccessTime,
  Whatshot,
  NewReleases,
  Share,
  Facebook,
  Twitter,
  Instagram,
  WhatsApp,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import AnimeCardSkeleton from "../components/AnimeCardSkeleton";
import { handleImageError, fallbackImages } from "../utils/image";
import { mockAnime } from "../data/mockAnime";
import QuickFilterSidebar from "../components/QuickFilterSidebar";
import AnimeAZList from "../components/AnimeAZList";

interface Anime {
  id: string;
  title: string;
  description: string;
  cover_image: string;
  banner_image: string;
  rating: number;
  year: number;
  genres: string[];
  episodes_count: number;
  studios: string[];
  duration: number;
  status: string;
  type: string;
  total_episodes: number;
  release_date: string;
}

const AnimeCard = ({ anime }: { anime: Anime }) => {
  const navigate = useNavigate();
  const theme = useTheme();

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: alpha(theme.palette.background.paper, 0.8),
        backdropFilter: "blur(10px)",
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
        },
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          height="300"
          image={anime.cover_image || fallbackImages.cover}
          alt={anime.title}
          onError={(e) => handleImageError(e)}
          sx={{
            objectFit: "cover",
            transition: "transform 0.3s",
            "&:hover": {
              transform: "scale(1.05)",
            },
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.8))",
            opacity: 0,
            transition: "opacity 0.3s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            "&:hover": {
              opacity: 1,
            },
          }}
        >
          <Stack direction="row" spacing={1}>
            <Tooltip title="Watch Now" TransitionComponent={Zoom}>
              <IconButton
                onClick={() => navigate(`/watch/${anime.id}/1`)}
                sx={{
                  bgcolor: "primary.main",
                  color: "white",
                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                }}
              >
                <PlayArrow />
              </IconButton>
            </Tooltip>
            <Tooltip title="Add to Watchlist" TransitionComponent={Zoom}>
              <IconButton
                sx={{
                  bgcolor: "secondary.main",
                  color: "white",
                  "&:hover": {
                    bgcolor: "secondary.dark",
                  },
                }}
              >
                <Add />
              </IconButton>
            </Tooltip>
          </Stack>
        </Box>
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="h6"
          component="h2"
          gutterBottom
          sx={{
            fontWeight: 600,
            fontSize: "1.1rem",
            lineHeight: 1.4,
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {anime.title}
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
          <Rating
            value={anime.rating}
            precision={0.5}
            readOnly
            size="small"
            sx={{ color: "warning.main" }}
          />
          <Typography variant="body2" color="text.secondary">
            ({anime.rating})
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
          {anime.genres.slice(0, 2).map((genre) => (
            <Chip
              key={genre}
              label={genre}
              size="small"
              sx={{
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                color: "primary.main",
                "&:hover": {
                  bgcolor: alpha(theme.palette.primary.main, 0.2),
                },
              }}
            />
          ))}
        </Stack>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Stack direction="row" spacing={1} alignItems="center" width="100%">
          <AccessTime sx={{ fontSize: 16, color: "text.secondary" }} />
          <Typography variant="body2" color="text.secondary">
            {anime.episodes_count} Episodes
          </Typography>
        </Stack>
      </CardActions>
    </Card>
  );
};

const AnimeRow = ({ title, items }: { title: string; items: Anime[] }) => {
  const theme = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 5;

  const handleNext = () => {
    setCurrentIndex((prev) =>
      Math.min(prev + itemsPerPage, items.length - itemsPerPage)
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - itemsPerPage, 0));
  };

  const visibleItems = items.slice(currentIndex, currentIndex + itemsPerPage);

  return (
    <Box sx={{ mb: 6 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <Typography
          variant="h4"
          component="h2"
          sx={{
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: 1,
            color: "text.primary",
          }}
        >
          {title === "Featured Anime" && (
            <Whatshot sx={{ color: "error.main" }} />
          )}
          {title === "Trending Now" && <Star sx={{ color: "warning.main" }} />}
          {title === "Recent Episodes" && (
            <NewReleases sx={{ color: "info.main" }} />
          )}
          {title}
        </Typography>
        <Box sx={{ flexGrow: 1 }} />
        <Stack direction="row" spacing={1}>
          <IconButton
            onClick={handlePrev}
            disabled={currentIndex === 0}
            sx={{
              bgcolor: alpha(theme.palette.background.paper, 0.8),
              "&:hover": {
                bgcolor: alpha(theme.palette.background.paper, 0.9),
              },
            }}
          >
            <NavigateBefore />
          </IconButton>
          <IconButton
            onClick={handleNext}
            disabled={currentIndex + itemsPerPage >= items.length}
            sx={{
              bgcolor: alpha(theme.palette.background.paper, 0.8),
              "&:hover": {
                bgcolor: alpha(theme.palette.background.paper, 0.9),
              },
            }}
          >
            <NavigateNext />
          </IconButton>
        </Stack>
      </Box>
      <Grid container spacing={3}>
        {visibleItems.map((anime) => (
          <Grid item xs={12} sm={6} md={4} lg={2.4} key={anime.id}>
            <AnimeCard anime={anime} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

const AnimeSlideshow = ({ items }: { items: Anime[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const theme = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [items.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const currentAnime = items[currentIndex];

  const handleShare = (platform: string) => {
    const currentAnime = items[currentIndex];
    const shareUrl = encodeURIComponent(window.location.href);
    const shareText = encodeURIComponent(
      `Check out ${currentAnime.title} on EnviStream!`
    );

    let shareLink = "";
    switch (platform) {
      case "facebook":
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
        break;
      case "twitter":
        shareLink = `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`;
        break;
      case "whatsapp":
        shareLink = `https://wa.me/?text=${shareText}%20${shareUrl}`;
        break;
      case "instagram":
        // Instagram doesn't support direct sharing via URL
        // We'll copy the link to clipboard instead
        navigator.clipboard.writeText(window.location.href);
        // You might want to show a snackbar notification here
        return;
      default:
        return;
    }

    window.open(shareLink, "_blank", "width=600,height=400");
  };

  return (
    <Box
      sx={{
        position: "relative",
        height: "500px",
        mb: 6,
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        >
          <CardMedia
            component="img"
            image={
              currentAnime.banner_image ||
              currentAnime.cover_image ||
              fallbackImages.banner
            }
            alt={currentAnime.title}
            onError={(e) => handleImageError(e)}
            sx={{
              height: "100%",
              objectFit: "cover",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background:
                "linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 100%)",
              display: "flex",
              alignItems: "center",
              p: 4,
            }}
          >
            <Container maxWidth="lg">
              <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} md={6}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Typography
                      variant="h2"
                      component="h1"
                      sx={{
                        fontWeight: 700,
                        color: "white",
                        mb: 2,
                        textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                      }}
                    >
                      {currentAnime.title}
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      sx={{ mb: 2 }}
                    >
                      <Rating
                        value={currentAnime.rating}
                        precision={0.5}
                        readOnly
                        sx={{ color: "warning.main" }}
                      />
                      <Typography variant="h6" sx={{ color: "white" }}>
                        ({currentAnime.rating})
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body1"
                      sx={{
                        color: "white",
                        mb: 3,
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {currentAnime.description}
                    </Typography>
                    <Stack direction="row" spacing={2}>
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={<PlayArrow />}
                        onClick={() => navigate(`/watch/${currentAnime.id}/1`)}
                        sx={{
                          bgcolor: "primary.main",
                          "&:hover": {
                            bgcolor: "primary.dark",
                          },
                        }}
                      >
                        Watch Now
                      </Button>
                      <Button
                        variant="outlined"
                        size="large"
                        startIcon={<Info />}
                        onClick={() => navigate(`/anime/${currentAnime.id}`)}
                        sx={{
                          borderColor: "white",
                          color: "white",
                          "&:hover": {
                            borderColor: "white",
                            bgcolor: "rgba(255,255,255,0.1)",
                          },
                        }}
                      >
                        More Info
                      </Button>
                    </Stack>
                  </motion.div>
                </Grid>
              </Grid>
            </Container>
          </Box>
        </motion.div>
      </AnimatePresence>

      {/* Social Share Buttons */}
      <Box
        sx={{
          position: "absolute",
          bottom: 16,
          right: 16,
          display: "flex",
          gap: 1,
          zIndex: 2,
        }}
      >
        <Tooltip title="Share on Facebook" TransitionComponent={Zoom}>
          <IconButton
            onClick={() => handleShare("facebook")}
            sx={{
              bgcolor: "#1877f2",
              color: "white",
              "&:hover": {
                bgcolor: "#166fe5",
              },
            }}
          >
            <Facebook />
          </IconButton>
        </Tooltip>
        <Tooltip title="Share on Twitter" TransitionComponent={Zoom}>
          <IconButton
            onClick={() => handleShare("twitter")}
            sx={{
              bgcolor: "#1da1f2",
              color: "white",
              "&:hover": {
                bgcolor: "#1a91da",
              },
            }}
          >
            <Twitter />
          </IconButton>
        </Tooltip>
        <Tooltip title="Share on Instagram" TransitionComponent={Zoom}>
          <IconButton
            onClick={() => handleShare("instagram")}
            sx={{
              bgcolor: "#e4405f",
              color: "white",
              "&:hover": {
                bgcolor: "#d63256",
              },
            }}
          >
            <Instagram />
          </IconButton>
        </Tooltip>
        <Tooltip title="Share on WhatsApp" TransitionComponent={Zoom}>
          <IconButton
            onClick={() => handleShare("whatsapp")}
            sx={{
              bgcolor: "#25d366",
              color: "white",
              "&:hover": {
                bgcolor: "#22c55e",
              },
            }}
          >
            <WhatsApp />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Navigation Arrows */}
      <IconButton
        onClick={handlePrev}
        sx={{
          position: "absolute",
          left: 16,
          top: "50%",
          transform: "translateY(-50%)",
          bgcolor: alpha(theme.palette.background.paper, 0.8),
          "&:hover": {
            bgcolor: alpha(theme.palette.background.paper, 0.9),
          },
        }}
      >
        <NavigateBefore />
      </IconButton>
      <IconButton
        onClick={handleNext}
        sx={{
          position: "absolute",
          right: 16,
          top: "50%",
          transform: "translateY(-50%)",
          bgcolor: alpha(theme.palette.background.paper, 0.8),
          "&:hover": {
            bgcolor: alpha(theme.palette.background.paper, 0.9),
          },
        }}
      >
        <NavigateNext />
      </IconButton>

      {/* Slide Indicators */}
      <Box
        sx={{
          position: "absolute",
          bottom: 16,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 1,
        }}
      >
        {items.map((_, index) => (
          <Box
            key={index}
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor:
                index === currentIndex
                  ? "white"
                  : alpha(theme.palette.background.paper, 0.5),
              cursor: "pointer",
              transition: "all 0.3s",
              "&:hover": {
                bgcolor: "white",
              },
            }}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </Box>
    </Box>
  );
};

const Home = () => {
  const [featuredAnime, setFeaturedAnime] = useState<Anime[]>([]);
  const [trendingAnime, setTrendingAnime] = useState<Anime[]>([]);
  const [recentEpisodes, setRecentEpisodes] = useState<Anime[]>([]);
  const [allAnime, setAllAnime] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setFeaturedAnime(mockAnime.featured);
        setTrendingAnime(mockAnime.trending);
        setRecentEpisodes(mockAnime.recent);
        setAllAnime([...mockAnime.featured, ...mockAnime.trending, ...mockAnime.recent]);
      } catch (error) {
        console.error("Error fetching anime data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleFilterChange = (filterType: string, value: string) => {
    // Handle filter changes here
    console.log(`Filter changed: ${filterType} = ${value}`);
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Container maxWidth="xl" sx={{ pt: 4 }}>
        <AnimeSlideshow items={featuredAnime} />
        <Box sx={{ display: "flex", gap: 4, mt: 4 }}>
          <QuickFilterSidebar onFilterChange={handleFilterChange} />
          <Box sx={{ flex: 1 }}>
            <AnimeRow title="Trending Now" items={trendingAnime} />
            <AnimeRow title="Recent Episodes" items={recentEpisodes} />
            <AnimeAZList />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
