import React, { useState, useEffect } from "react";
import { Box, Grid, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import cake1 from "../assets/Images/banner-cake1.png";
import cake2 from "../assets/Images/banner-cake2.png";
import cake3 from "../assets/Images/banner-cake3.png";
import cake4 from "../assets/Images/banner-cake4.png";

const cakes = [
  {
    image: cake1,
    title: "NEW DELICIOUS CAKE COLLECTION",
    description: "Free delivery with our special service and not redeemable",
    button: "View collections"
},
  {
    image: cake2,
    title: "CHOCOLATE LOVERS SPECIAL",
    description: "Free Delivery on orders above Rs.25 & non-redeemable",
    button:"ORDER NOW"
},
  {
    image: cake3,
    title: "FONDANT CAKES",
    description: "Free delivery on First order & not redeemable",
    button:"VIEW MENU"
},
  {
    image: cake4,
    title: "Best Deals for you",
    description: "Offers screen with '10%OFF-MIN 499','15%OFF-MIN 999'",
    button:"Get code & wallet"
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % cakes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const cake = cakes[current];
  const navigate = useNavigate();

  return (

    <Box sx={{
        width:"100%",
        minHeight:"100vh",
        display:"flex",
        alignItems:"center",
        textAlign:"center",
        justifyContent: "center",
        overflowX: "hidden",   // 🔥 Important
    overflowY: "hidden", 
background: "linear-gradient(90deg, #041424 0%, #0a2c4f 50%, #103e6a 100%)",
    }}>
    <Box
      sx={{
    maxWidth:"100%",
        // width: "100%",
        // height: "100vh",
        display: "flex",
        alignItems: "center",
        textAlign:"center",
        overflowX: "hidden",   // 🔥 Important
    overflowY: "hidden", 
        background: "linear-gradient(90deg, #041424 0%, #0a2c4f 50%, #103e6a 100%)",     
   // border:"2x soled #fff7ef",
        px: { xs: 3, md: 10 }, // inner spacing only
      }}
    >
      <Grid container
  alignItems="center"
  spacing={4}
  sx={{
    margin: 0,     // 🔥 removes negative margin
    width: "100%",
  }}>

        {/* LEFT IMAGE */}
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={cake.image}
            alt={cake.title}
            sx={{
              width: "100%",
                 maxHeight: { xs: 300, sm: 380, md: 500 },
              objectFit: "contain",
            }}
          />
        </Grid>

        {/* RIGHT TEXT */}
        <Grid item xs={12} md={6} textAlign={{ xs: "center", md: "left" }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              color: "white",
              mb: 2,
              maxWidth:400,
              mx:"auto",
               fontSize: {
            xs: "24px",
            sm: "32px",
            md: "42px",
          },
            }}
          >
            {cake.title}
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "grey",
              mb: 4,
              maxWidth:400,
              mx:"auto",
              fontSize: {
            xs: "14px",
            sm: "16px",
            md: "18px",
              },
            }}
          >
            {cake.description}
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#f51616ff",
              px: { xs: 4, md: 6 },
              py: 1.8,
              borderRadius: "30px",
              fontWeight: 600,
               fontSize: { xs: "14px", md: "16px" },
              "&:hover": {
                backgroundColor: "#e01010ff",
              },
            }}
          >
            {cake.button}
          </Button>
        </Grid>

      </Grid>
      <Box
        sx={{
          position: "absolute",
  
        
              left: "50%",
          bottom: 20,
  
    transform: "translateX(-50%)",
    display: "flex",
    gap: 1.5,
        }}
      >
        {cakes.map((_, index) => (
          <Box
            key={index}
            onClick={() => setCurrent(index)}
            sx={{
              width: current === index ? 12 : 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: current === index ? "#ffffff" : "#90a4ae",
              transition: "all 0.3s ease",
              cursor: "pointer",

            }}
          />
        ))}
        </Box>
    </Box>
    </Box>
  
  );
}

export default Hero;