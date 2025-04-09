import React, { useState } from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider,
  useTheme,
} from "@mui/material";
import {
  ExpandMore,
  Whatshot,
  CalendarToday,
  CalendarMonth,
} from "@mui/icons-material";

interface QuickFilterSidebarProps {
  onFilterChange: (filterType: string, value: string) => void;
}

const QuickFilterSidebar: React.FC<QuickFilterSidebarProps> = ({
  onFilterChange,
}) => {
  const theme = useTheme();
  const [expanded, setExpanded] = useState<string | false>("genres");

  const handleChange =
    (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  const filters = {
    genres: [
      "Action",
      "Adventure",
      "Comedy",
      "Drama",
      "Fantasy",
      "Horror",
      "Romance",
      "Sci-Fi",
      "Slice of Life",
      "Sports",
      "Mystery",
      "Thriller",
    ],
    countries: ["Japan", "China", "South Korea", "United States"],
    seasons: ["Spring", "Summer", "Fall", "Winter"],
    years: ["2024", "2023", "2022", "2021", "2020"],
    types: ["TV", "Movie", "OVA", "ONA", "Special"],
    status: ["Ongoing", "Completed", "Upcoming"],
    languages: ["Japanese", "English", "Korean", "Chinese"],
    sortDefault: ["Popularity", "Rating", "Latest", "Oldest"],
  };

  const topAnime = {
    today: [
      { title: "Attack on Titan", rating: 4.8 },
      { title: "Demon Slayer", rating: 4.7 },
      { title: "Jujutsu Kaisen", rating: 4.6 },
      { title: "Chainsaw Man", rating: 4.5 },
      { title: "Spy x Family", rating: 4.4 },
    ],
    week: [
      { title: "Solo Leveling", rating: 4.9 },
      { title: "The Dangers in My Heart", rating: 4.7 },
      { title: "Blue Lock", rating: 4.6 },
      { title: "My Hero Academia", rating: 4.5 },
      { title: "One Piece", rating: 4.4 },
    ],
    month: [
      { title: "Demon Slayer", rating: 4.8 },
      { title: "Attack on Titan", rating: 4.7 },
      { title: "Jujutsu Kaisen", rating: 4.6 },
      { title: "Chainsaw Man", rating: 4.5 },
      { title: "Spy x Family", rating: 4.4 },
    ],
  };

  const renderFilterSection = (
    title: string,
    items: string[],
    filterType: string
  ) => (
    <Accordion
      expanded={expanded === filterType}
      onChange={handleChange(filterType)}
      sx={{
        bgcolor: "background.paper",
        "&:before": { display: "none" },
        boxShadow: "none",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMore />}
        sx={{
          "& .MuiAccordionSummary-content": {
            margin: "8px 0",
          },
        }}
      >
        <Typography variant="subtitle1" fontWeight={600}>
          {title}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {items.map((item) => (
            <Chip
              key={item}
              label={item}
              size="small"
              onClick={() => onFilterChange(filterType, item)}
              sx={{
                bgcolor: "action.hover",
                "&:hover": {
                  bgcolor: "action.selected",
                },
              }}
            />
          ))}
        </Box>
      </AccordionDetails>
    </Accordion>
  );

  const renderTopAnimeSection = (
    title: string,
    items: { title: string; rating: number }[],
    icon: React.ReactNode
  ) => (
    <Box sx={{ mt: 3 }}>
      <Typography
        variant="subtitle1"
        fontWeight={600}
        sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
      >
        {icon}
        {title}
      </Typography>
      <List>
        {items.map((item, index) => (
          <React.Fragment key={item.title}>
            <ListItem
              sx={{
                py: 1,
                cursor: "pointer",
                "&:hover": {
                  bgcolor: "action.hover",
                },
              }}
            >
              <ListItemText
                primary={
                  <Typography
                    variant="body2"
                    sx={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <span>
                      {index + 1}. {item.title}
                    </span>
                    <span style={{ color: theme.palette.warning.main }}>
                      {item.rating}
                    </span>
                  </Typography>
                }
              />
            </ListItem>
            {index < items.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </List>
    </Box>
  );

  return (
    <Box
      sx={{
        width: 280,
        bgcolor: "background.paper",
        borderRight: "1px solid",
        borderColor: "divider",
        height: "100%",
        overflowY: "auto",
        position: "sticky",
        top: 64,
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
          Quick Filters
        </Typography>

        {renderFilterSection("Genres", filters.genres, "genres")}
        {renderFilterSection("Countries", filters.countries, "countries")}
        {renderFilterSection("Seasons", filters.seasons, "seasons")}
        {renderFilterSection("Years", filters.years, "years")}
        {renderFilterSection("Types", filters.types, "types")}
        {renderFilterSection("Status", filters.status, "status")}
        {renderFilterSection("Languages", filters.languages, "languages")}
        {renderFilterSection("Sort By", filters.sortDefault, "sortDefault")}

        <Divider sx={{ my: 3 }} />

        {renderTopAnimeSection("Top Today", topAnime.today, <Whatshot />)}
        {renderTopAnimeSection(
          "Top This Week",
          topAnime.week,
          <CalendarToday />
        )}
        {renderTopAnimeSection(
          "Top This Month",
          topAnime.month,
          <CalendarMonth />
        )}
      </Box>
    </Box>
  );
};

export default QuickFilterSidebar;
