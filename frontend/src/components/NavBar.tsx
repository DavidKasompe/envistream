import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  Notifications as NotificationsIcon,
  AccountCircle,
  Home,
  Movie,
  MenuBook,
  Person,
  Logout,
} from "@mui/icons-material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const NavBar = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState<null | HTMLElement>(
    null
  );
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMobileMenuAnchor(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
    navigate("/");
  };

  const menuItems = [
    { text: "Home", icon: <Home />, path: "/" },
    { text: "Anime", icon: <Movie />, path: "/anime" },
    { text: "Manga", icon: <MenuBook />, path: "/manga" },
  ];

  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMenuAnchor}
      open={Boolean(mobileMenuAnchor)}
      onClose={handleMenuClose}
      PaperProps={{
        sx: {
          mt: 1.5,
          minWidth: 180,
          bgcolor: "background.paper",
        },
      }}
    >
      {menuItems.map((item) => (
        <MenuItem
          key={item.text}
          component={RouterLink}
          to={item.path}
          onClick={handleMenuClose}
          sx={{
            color: "text.primary",
            "&:hover": {
              bgcolor: "action.hover",
            },
          }}
        >
          <ListItemIcon sx={{ color: "inherit" }}>{item.icon}</ListItemIcon>
          {item.text}
        </MenuItem>
      ))}
      <Divider />
      {isAuthenticated ? (
        <>
          <MenuItem
            component={RouterLink}
            to="/profile"
            onClick={handleMenuClose}
            sx={{
              color: "text.primary",
              "&:hover": {
                bgcolor: "action.hover",
              },
            }}
          >
            <ListItemIcon sx={{ color: "inherit" }}>
              <AccountCircle />
            </ListItemIcon>
            Profile
          </MenuItem>
          <MenuItem
            onClick={handleLogout}
            sx={{
              color: "text.primary",
              "&:hover": {
                bgcolor: "action.hover",
              },
            }}
          >
            <ListItemIcon sx={{ color: "inherit" }}>
              <Logout />
            </ListItemIcon>
            Logout
          </MenuItem>
        </>
      ) : (
        <MenuItem
          component={RouterLink}
          to="/login"
          onClick={handleMenuClose}
          sx={{
            color: "text.primary",
            "&:hover": {
              bgcolor: "action.hover",
            },
          }}
        >
          <ListItemIcon sx={{ color: "inherit" }}>
            <Person />
          </ListItemIcon>
          Login
        </MenuItem>
      )}
    </Menu>
  );

  const renderDesktopMenu = (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      {menuItems.map((item) => (
        <Button
          key={item.text}
          component={RouterLink}
          to={item.path}
          color="inherit"
          startIcon={item.icon}
          sx={{
            textTransform: "none",
            fontWeight: 500,
            "&:hover": {
              bgcolor: "rgba(255, 255, 255, 0.1)",
            },
          }}
        >
          {item.text}
        </Button>
      ))}
      <IconButton color="inherit" size="large">
        <SearchIcon />
      </IconButton>
      <IconButton color="inherit" size="large">
        <NotificationsIcon />
      </IconButton>
      {isAuthenticated ? (
        <>
          <IconButton
            edge="end"
            aria-label="account of current user"
            aria-haspopup="true"
            onClick={handleProfileMenuOpen}
            color="inherit"
            size="large"
          >
            <AccountCircle />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            PaperProps={{
              sx: {
                mt: 1.5,
                minWidth: 180,
                bgcolor: "background.paper",
              },
            }}
          >
            <MenuItem
              component={RouterLink}
              to="/profile"
              onClick={handleMenuClose}
              sx={{
                color: "text.primary",
                "&:hover": {
                  bgcolor: "action.hover",
                },
              }}
            >
              <ListItemIcon sx={{ color: "inherit" }}>
                <AccountCircle />
              </ListItemIcon>
              Profile
            </MenuItem>
            <MenuItem
              onClick={handleLogout}
              sx={{
                color: "text.primary",
                "&:hover": {
                  bgcolor: "action.hover",
                },
              }}
            >
              <ListItemIcon sx={{ color: "inherit" }}>
                <Logout />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </>
      ) : (
        <Button
          component={RouterLink}
          to="/login"
          color="inherit"
          startIcon={<Person />}
          sx={{
            textTransform: "none",
            fontWeight: 500,
            "&:hover": {
              bgcolor: "rgba(255, 255, 255, 0.1)",
            },
          }}
        >
          Login
        </Button>
      )}
    </Box>
  );

  return (
    <AppBar
      position="sticky"
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        boxShadow: "none",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: "none",
            color: "primary.main",
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          EnviStream
        </Typography>

        {isMobile ? (
          <>
            <IconButton
              edge="start"
              color="inherit"
              aria-label="open drawer"
              onClick={handleMobileMenuOpen}
              size="large"
            >
              <MenuIcon />
            </IconButton>
            {renderMobileMenu}
          </>
        ) : (
          renderDesktopMenu
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar; 