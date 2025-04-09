import { useState } from "react";
import {
  Container,
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Divider,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import { useAuth } from "../contexts/AuthContext";

interface AnimeItem {
  id: number;
  title: string;
  status: string;
  episodes: number;
}

const AdminDashboard = () => {
  const { user } = useAuth();
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedAnime, setSelectedAnime] = useState<AnimeItem | null>(null);

  // Mock data - replace with actual API calls
  const [animeList, setAnimeList] = useState<AnimeItem[]>([
    { id: 1, title: "Naruto", status: "Completed", episodes: 220 },
    { id: 2, title: "One Piece", status: "Ongoing", episodes: 1000 },
  ]);

  const handleAddAnime = () => {
    setSelectedAnime(null);
    setOpenDialog(true);
  };

  const handleEditAnime = (anime: AnimeItem) => {
    setSelectedAnime(anime);
    setOpenDialog(true);
  };

  const handleDeleteAnime = (animeId: number) => {
    // TODO: Implement actual delete API call
    setAnimeList(animeList.filter((anime) => anime.id !== animeId));
  };

  const handleSaveAnime = () => {
    // TODO: Implement actual save/update API call
    setOpenDialog(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Welcome back, {user?.username}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Statistics Cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Anime
              </Typography>
              <Typography variant="h5">{animeList.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Active Users
              </Typography>
              <Typography variant="h5">1,234</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Views
              </Typography>
              <Typography variant="h5">45,678</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Reports
              </Typography>
              <Typography variant="h5">23</Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Anime Management */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography variant="h6">Manage Anime</Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddAnime}
              >
                Add New Anime
              </Button>
            </Box>
            <List>
              {animeList.map((anime, index) => (
                <div key={anime.id}>
                  {index > 0 && <Divider />}
                  <ListItem>
                    <ListItemText
                      primary={anime.title}
                      secondary={`${anime.status} • ${anime.episodes} episodes`}
                    />
                    <ListItemSecondaryAction>
                      <IconButton
                        edge="end"
                        aria-label="edit"
                        onClick={() => handleEditAnime(anime)}
                        sx={{ mr: 1 }}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        edge="end"
                        aria-label="delete"
                        onClick={() => handleDeleteAnime(anime.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                </div>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>

      {/* Add/Edit Anime Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>
          {selectedAnime ? "Edit Anime" : "Add New Anime"}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Title"
            fullWidth
            defaultValue={selectedAnime?.title}
          />
          <TextField
            margin="dense"
            label="Status"
            fullWidth
            defaultValue={selectedAnime?.status}
          />
          <TextField
            margin="dense"
            label="Episodes"
            type="number"
            fullWidth
            defaultValue={selectedAnime?.episodes}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveAnime} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AdminDashboard;
