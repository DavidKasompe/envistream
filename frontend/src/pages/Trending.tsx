import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Tabs,
  Tab,
  Grid,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  Rating,
  Chip,
  useTheme,
  alpha,
  Badge,
} from "@mui/material";
import {
  PlayArrow,
  TrendingUp,
  Favorite,
  FavoriteBorder,
  Whatshot,
} from "@mui/icons-material";
import { motion, AnimatePresence } from "framer-motion";
import AnimeCardSkeleton from "../components/AnimeCardSkeleton";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`trending-tabpanel-${index}`}
      aria-labelledby={`trending-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
};

// Mock data - replace with API calls
const TRENDING_DATA = {
  daily: [
    {
      id: 1,
      title: "Demon Slayer",
      image: "https://wallpapercave.com/wp/wp4771870.jpg",
      rating: 4.9,
      genres: ["Action", "Supernatural"],
      views: 125000,
      trend: 15, // Percentage increase
      episodes: 26,
    },
    {
      id: 2,
      title: "Jujutsu Kaisen",
      image: "https://wallpapercave.com/wp/wp8289364.jpg",
      rating: 4.8,
      genres: ["Action", "Fantasy"],
      views: 98000,
      trend: 12,
      episodes: 24,
    },
    // Add more daily trending anime
  ],
  weekly: [
    {
      id: 3,
      title: "Attack on Titan",
      image: "https://wallpapercave.com/wp/wp7285533.jpg",
      rating: 4.9,
      genres: ["Action", "Drama"],
      views: 450000,
      trend: 25,
      episodes: 25,
    },
    // Add more weekly trending anime
  ],
  monthly: [
    {
      id: 4,
      title: "One Piece",
      image: "https://wallpapercave.com/wp/wp8668855.jpg",
      rating: 4.8,
      genres: ["Adventure", "Action"],
      views: 1200000,
      trend: 8,
      episodes: 1000,
    },
    // Add more monthly trending anime
  ],
};

const Trending = () => {
  const theme = useTheme();
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };

  const handleFavoriteToggle = (animeId: number) => {
    setFavorites((prev) =>
      prev.includes(animeId)
        ? prev.filter((id) => id !== animeId)
        : [...prev, animeId]
    );
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    }
    if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views.toString();
  };

  const getCurrentTrendingData = () => {
    switch (tab) {
      case 0:
        return TRENDING_DATA.daily;
      case 1:
        return TRENDING_DATA.weekly;
      case 2:
        return TRENDING_DATA.monthly;
      default:
        return [];
    }
  };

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
                display: "flex",
                alignItems: "center",
                gap: 2,
                fontWeight: 900,
                fontSize: { xs: "2rem", md: "3rem" },
                background: "linear-gradient(45deg, #fff, #e0e0e0)",
                backgroundClip: "text",
                textFillColor: "transparent",
                textShadow: "0 2px 4px rgba(0,0,0,0.2)",
                mb: 2,
              }}
            >
              <Whatshot
                sx={{
                  fontSize: { xs: "2.5rem", md: "3.5rem" },
                  color: "error.main",
                }}
              />
              Trending Now
            </Typography>
            <Typography
              color="grey.400"
              sx={{
                fontSize: "1.2rem",
                maxWidth: 600,
                lineHeight: 1.6,
              }}
            >
              Discover what's hot in the anime world right now
            </Typography>
          </Box>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Box
            sx={{
              borderBottom: 1,
              borderColor: "rgba(255,255,255,0.1)",
              mb: 6,
              position: "relative",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
              },
            }}
          >
            <Tabs
              value={tab}
              onChange={handleTabChange}
              aria-label="trending periods"
              textColor="primary"
              indicatorColor="primary"
              centered
              sx={{
                "& .MuiTab-root": {
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  color: "grey.400",
                  transition: "all 0.2s ease",
                  textTransform: "none",
                  minWidth: 120,
                  "&:hover": {
                    color: "primary.light",
                  },
                  "&.Mui-selected": {
                    color: "primary.main",
                  },
                },
                "& .MuiTabs-indicator": {
                  height: 3,
                  borderRadius: "3px 3px 0 0",
                  background: "linear-gradient(90deg, #00b4db, #0083b0)",
                },
              }}
            >
              {["Today", "This Week", "This Month"].map((label, index) => (
                <Tab
                  key={label}
                  label={label}
                  icon={
                    <Badge
                      badgeContent={
                        index === 0
                          ? TRENDING_DATA.daily.length
                          : index === 1
                          ? TRENDING_DATA.weekly.length
                          : TRENDING_DATA.monthly.length
                      }
                      color="error"
                      sx={{
                        "& .MuiBadge-badge": {
                          right: -15,
                          top: -5,
                          bgcolor: "error.main",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                        },
                      }}
                    >
                      <Box />
                    </Badge>
                  }
                />
              ))}
            </Tabs>
          </Box>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {loading ? (
            <Grid container spacing={3}>
              {[...Array(6)].map((_, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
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
            <TabPanel value={tab} index={tab}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <Grid container spacing={3}>
                  {getCurrentTrendingData().map((anime, index) => (
                    <Grid item xs={12} sm={6} md={4} key={anime.id}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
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
                          <Box
                            sx={{ position: "relative", overflow: "hidden" }}
                          >
                            <CardMedia
                              component="img"
                              height="400"
                              image={anime.image}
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
                              <IconButton
                                color="primary"
                                size="large"
                                sx={{
                                  bgcolor: "rgba(255,255,255,0.1)",
                                  backdropFilter: "blur(4px)",
                                  transform: "scale(1.2)",
                                  transition: "all 0.2s ease",
                                  "&:hover": {
                                    bgcolor: "primary.main",
                                    transform: "scale(1.3)",
                                  },
                                }}
                              >
                                <PlayArrow />
                              </IconButton>
                              <Typography
                                variant="body1"
                                align="center"
                                sx={{
                                  color: "grey.300",
                                  textShadow: "0 2px 4px rgba(0,0,0,0.3)",
                                }}
                              >
                                {anime.episodes} Episodes
                              </Typography>
                            </Box>
                            <Chip
                              icon={<TrendingUp />}
                              label={`+${anime.trend}%`}
                              color="error"
                              size="small"
                              sx={{
                                position: "absolute",
                                top: 16,
                                right: 16,
                                fontWeight: "bold",
                                backdropFilter: "blur(4px)",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                                "& .MuiChip-icon": {
                                  color: "inherit",
                                },
                              }}
                            />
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
                                component="div"
                                noWrap
                                sx={{
                                  fontWeight: 800,
                                  color: "common.white",
                                  textShadow: "0 2px 4px rgba(0,0,0,0.2)",
                                }}
                              >
                                {anime.title}
                              </Typography>
                              <IconButton
                                size="small"
                                onClick={() => handleFavoriteToggle(anime.id)}
                                sx={{
                                  color: favorites.includes(anime.id)
                                    ? "error.main"
                                    : "grey.400",
                                  transition: "all 0.2s ease",
                                  "&:hover": {
                                    transform: "scale(1.2)",
                                  },
                                }}
                              >
                                {favorites.includes(anime.id) ? (
                                  <Favorite />
                                ) : (
                                  <FavoriteBorder />
                                )}
                              </IconButton>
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
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 0.5,
                                }}
                              >
                                {formatViews(anime.views)} views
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
                      </motion.div>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            </TabPanel>
          )}
        </AnimatePresence>
      </Container>
    </Box>
  );
};

export default Trending;
