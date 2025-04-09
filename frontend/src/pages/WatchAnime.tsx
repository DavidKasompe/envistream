import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  IconButton,
  Paper,
  Grid,
  Button,
  Slider,
  Stack,
} from "@mui/material";
import {
  PlayArrow,
  Pause,
  SkipNext,
  SkipPrevious,
  Fullscreen,
  VolumeUp,
  VolumeOff,
  Settings,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import { api } from "../services/api";

interface Episode {
  id: string;
  number: number;
  title: string;
  streams: {
    url: string;
    quality: string;
  }[];
}

interface AnimeDetails {
  id: string;
  title: string;
  description: string;
  episodes: Episode[];
}

const WatchAnime = () => {
  const { id, episodeId } = useParams<{ id: string; episodeId: string }>();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [animeDetails, setAnimeDetails] = useState<AnimeDetails | null>(null);
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);
  const [selectedQuality, setSelectedQuality] = useState<string>("720p");

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    const fetchAnimeDetails = async () => {
      try {
        setIsLoading(true);
        const response = await api.get(`/anime/${id}/`);
        setAnimeDetails(response.data);
        setError(null);
      } catch (err) {
        setError("Failed to fetch anime details");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnimeDetails();
  }, [id]);

  useEffect(() => {
    const fetchEpisodeStreams = async () => {
      if (!episodeId) return;
      try {
        setIsLoading(true);
        const response = await api.get(`/anime/episodes/${episodeId}/streams/`);
        const episode = response.data;
        setCurrentEpisode(episode);
        setError(null);
      } catch (err) {
        setError("Failed to fetch episode streams");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEpisodeStreams();
  }, [episodeId]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      setDuration(videoRef.current.duration);
    }
  };

  const handleVolumeChange = (event: Event, newValue: number | number[]) => {
    const value = newValue as number;
    setVolume(value);
    if (videoRef.current) {
      videoRef.current.volume = value;
    }
  };

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = (event: Event, newValue: number | number[]) => {
    const value = newValue as number;
    if (videoRef.current) {
      videoRef.current.currentTime = value;
      setCurrentTime(value);
    }
  };

  const handleQualityChange = (quality: string) => {
    setSelectedQuality(quality);
    if (currentEpisode && videoRef.current) {
      const stream = currentEpisode.streams.find(s => s.quality === quality);
      if (stream) {
        const currentTime = videoRef.current.currentTime;
        videoRef.current.src = stream.url;
        videoRef.current.currentTime = currentTime;
        if (isPlaying) {
          videoRef.current.play();
        }
      }
    }
  };

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh" }}>
      {/* Video Player Section */}
      <Box sx={{ position: "relative", width: "100%", paddingTop: "56.25%" }}>
        <Box
          component="video"
          ref={videoRef}
          src={currentEpisode?.streams.find(s => s.quality === selectedQuality)?.url}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleTimeUpdate}
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: "black",
          }}
        />

        {/* Video Controls */}
        <Paper
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            bgcolor: "rgba(0,0,0,0.7)",
            p: 1,
          }}
        >
          {/* Progress Bar */}
          <Slider
            value={currentTime}
            min={0}
            max={duration}
            onChange={handleSeek}
            sx={{ width: "100%", mb: 1 }}
          />

          {/* Control Buttons */}
          <Stack direction="row" spacing={2} alignItems="center">
            <IconButton onClick={handlePlayPause} color="primary">
              {isPlaying ? <Pause /> : <PlayArrow />}
            </IconButton>

            <Typography sx={{ color: "white", minWidth: 100 }}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </Typography>

            <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 150 }}>
              <IconButton onClick={handleMute} color="primary">
                {isMuted ? <VolumeOff /> : <VolumeUp />}
              </IconButton>
              <Slider
                value={volume}
                min={0}
                max={1}
                step={0.1}
                onChange={handleVolumeChange}
                sx={{ width: 100 }}
              />
            </Stack>

            <Box sx={{ flexGrow: 1 }} />

            {/* Quality Selection */}
            <Box sx={{ minWidth: 100 }}>
              <select
                value={selectedQuality}
                onChange={(e) => handleQualityChange(e.target.value)}
                style={{
                  backgroundColor: "transparent",
                  color: "white",
                  border: "1px solid white",
                  padding: "4px",
                  borderRadius: "4px",
                }}
              >
                {currentEpisode?.streams.map((stream) => (
                  <option key={stream.quality} value={stream.quality}>
                    {stream.quality}
                  </option>
                ))}
              </select>
            </Box>
          </Stack>
        </Paper>
      </Box>

      {/* Episode List */}
      <Grid container spacing={2} sx={{ mt: 4, px: 2 }}>
        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom>
            {animeDetails?.title} - Episodes
          </Typography>
        </Grid>
        {animeDetails?.episodes.map((episode) => (
          <Grid item xs={12} sm={6} md={4} key={episode.id}>
            <Link to={`/watch/${id}/${episode.id}`} style={{ textDecoration: "none" }}>
              <Paper
                sx={{
                  p: 2,
                  bgcolor: episode.id === episodeId ? "primary.main" : "background.paper",
                  cursor: "pointer",
                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                }}
              >
                <Typography variant="subtitle1">
                  Episode {episode.number}: {episode.title}
                </Typography>
              </Paper>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default WatchAnime;
