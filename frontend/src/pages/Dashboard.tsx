import { Box, Container, Typography, Grid, Paper, Card, CardContent, CardMedia } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { getImageFallback } from '../utils/image';

interface WatchHistoryItem {
  id: number;
  anime: {
    id: number;
    title: string;
    cover_image: string;
  };
  episode: {
    id: number;
    number: number;
    duration: number;
  };
  watched_at: string;
}

interface AnimeRecommendation {
  id: number;
  title: string;
  cover_image: string;
  genres: string[];
  rating: number;
}

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Fetch user's watch history
  const { data: watchHistory = [] } = useQuery<WatchHistoryItem[]>({
    queryKey: ['watchHistory'],
    queryFn: async () => {
      const response = await api.get('/anime/watch-history/');
      return response.data;
    }
  });

  // Fetch user's recommended anime
  const { data: recommendations = [] } = useQuery<AnimeRecommendation[]>({
    queryKey: ['recommendations'],
    queryFn: async () => {
      const response = await api.get('/anime/recommendations/');
      return response.data;
    }
  });

  const handleAnimeClick = (animeId: number) => {
    navigate(`/anime/${animeId}`);
  };

  const handleContinueWatching = (animeId: number, episodeId: number) => {
    navigate(`/watch/${animeId}/${episodeId}`);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Welcome back, {user?.username}!
      </Typography>

      <Grid container spacing={3}>
        {/* Continue Watching Section */}
        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>
            Continue Watching
          </Typography>
          <Grid container spacing={2}>
            {watchHistory.length > 0 ? (
              watchHistory.slice(0, 4).map((item) => (
                <Grid item xs={12} sm={6} md={3} key={item.id}>
                  <Card 
                    sx={{ cursor: 'pointer' }}
                    onClick={() => handleContinueWatching(item.anime.id, item.episode.id)}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={getImageFallback(item.anime.cover_image)}
                      alt={item.anime.title}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent>
                      <Typography variant="subtitle1" noWrap>
                        {item.anime.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Episode {item.episode.number}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="body1" color="text.secondary">
                    No watch history yet. Start watching some anime!
                  </Typography>
                </Paper>
              </Grid>
            )}
          </Grid>
        </Grid>

        {/* Recommended Anime Section */}
        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>
            Recommended for You
          </Typography>
          <Grid container spacing={2}>
            {recommendations.length > 0 ? (
              recommendations.slice(0, 4).map((anime) => (
                <Grid item xs={12} sm={6} md={3} key={anime.id}>
                  <Card 
                    sx={{ cursor: 'pointer' }}
                    onClick={() => handleAnimeClick(anime.id)}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={getImageFallback(anime.cover_image)}
                      alt={anime.title}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent>
                      <Typography variant="subtitle1" noWrap>
                        {anime.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {anime.genres.slice(0, 2).join(', ')}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="body1" color="text.secondary">
                    No recommendations yet. Watch more anime to get personalized recommendations!
                  </Typography>
                </Paper>
              </Grid>
            )}
          </Grid>
        </Grid>

        {/* User Stats Section */}
        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>
            Your Stats
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h4">
                  {watchHistory.length}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Episodes Watched
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h4">
                  {Math.round(watchHistory.reduce((acc, curr) => 
                    acc + (curr.episode.duration || 0), 0) / 60)}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Hours Watched
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="h4">
                  {new Set(watchHistory.map(item => item.anime.id)).size}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Anime Started
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
