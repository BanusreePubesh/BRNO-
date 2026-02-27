import { AppBar, Toolbar, Typography, Button, Box,InputBase } from "@mui/material";
import {Search, LocationOn, ShoppingCart, Favorite,
  ChevronLeft, ChevronRight, Circle, TrackChanges}
 from "@mui/icons-material";

import Logo from "../assets/Images/logo.png"
import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import {
  TextField,
  IconButton,
  Badge,
  InputAdornment,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import { PiShoppingCartLight } from "react-icons/pi";
import { CiHeart } from "react-icons/ci";
import { useNavigate } from "react-router-dom";


export default function Navbar() {
  const navigate = useNavigate();


     const [location, setLocation] = useState("");
  const [search, setSearch] = useState("");
// 📍 Get Current Location
  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // 🌍 Reverse Geocoding using OpenStreetMap (Free)
          const res = await axios.get(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );

          setLocation(res.data.display_name);
        } catch (error) {
          console.error(error);
          alert("Unable to fetch address");
        }
      },
      () => {
        alert("Permission denied");
      }
    );
  };
  return (

    <Box sx={{ width: "100%", bgcolor: "#f5f6fa" }}>

  {/* Top Strip */}
  <Box
    sx={{
      bgcolor: "#1a1a2e",
      py: 1,
      textAlign: "center",
    }}
  >
    <Typography sx={{ color: "#ccc", fontSize: 12 }}>
      🎉 Perfect for every occasion |
      <Box component="span" sx={{ color: "#f97316", fontWeight: 800, ml: 1 }}>
        Order Now
      </Box>
    </Typography>
  </Box>

  {/* Main Navbar */}
  <Box
    sx={{
      px: { xs: 2, md: 4 },
      py: 2,
      display: "flex",
      flexDirection: { xs: "column", md: "row" },
      alignItems: { xs: "stretch", md: "center" },
      justifyContent: "space-between",
      gap: 2,
      bgcolor: "white",
    }}
  >

    {/* Logo */}
    <Box
      component="img"
      src={Logo}
      sx={{
        width: 130,
        alignSelf: { xs: "center", md: "flex-start" },
      }}
    />

    {/* Search Section */}
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: { xs: "column", sm: "row" },
        gap: 1,
      }}
    >
      {/* Location */}
      <TextField
        fullWidth
        value={location}
        placeholder="Location"
        size="small"
        InputProps={{
          startAdornment: (
            <IconButton onClick={detectLocation}>
              <LocationOnIcon color="error" />
            </IconButton>
          ),
        }}
      />

      {/* Search */}
      <TextField
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search food..."
        size="small"
        InputProps={{
          endAdornment: <SearchIcon />,
        }}
      />
    </Box>

    {/* Right Section */}
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        flexWrap: "wrap",
        justifyContent: { xs: "center", md: "flex-end" },
      }}
    >
      <Button variant="contained" size="small">
        Track
      </Button>

      <Button onClick={() => navigate("/login")} size="small">
        Login
      </Button>

      <Button
        onClick={() => navigate("/register")}
        variant="contained"
        size="small"
      >
        Sign Up
      </Button>

      <IconButton>
        <Badge badgeContent={2} color="error">
          <PiShoppingCartLight />
        </Badge>
      </IconButton>

      <IconButton>
        <CiHeart />
      </IconButton>
    </Box>
  </Box>
</Box>
    
  );
}