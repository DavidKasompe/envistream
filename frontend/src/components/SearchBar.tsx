import React, { useState } from "react";
import {
  TextField,
  Box,
  Paper,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Search as SearchIcon, Close as CloseIcon } from "@mui/icons-material";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  onSubmit,
  placeholder = "Search anime...",
}) => {
  return (
    <Paper
      component="form"
      onSubmit={onSubmit}
      sx={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        bgcolor: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(10px)",
        borderRadius: 2,
        p: "2px 8px",
        transition: "all 0.3s ease-in-out",
        border: "1px solid rgba(255,255,255,0.1)",
        "&:hover, &:focus-within": {
          bgcolor: "rgba(255,255,255,0.1)",
          borderColor: "primary.main",
        },
      }}
    >
      <TextField
        fullWidth
        variant="standard"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        InputProps={{
          disableUnderline: true,
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: "grey.500" }} />
            </InputAdornment>
          ),
          endAdornment: value && (
            <InputAdornment position="end">
              <IconButton
                size="small"
                onClick={() => onChange("")}
                sx={{ color: "grey.500" }}
              >
                <CloseIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{
          "& .MuiInputBase-input": {
            color: "common.white",
          },
          "& .MuiInputBase-input::placeholder": {
            color: "grey.500",
          },
        }}
      />
    </Paper>
  );
};
