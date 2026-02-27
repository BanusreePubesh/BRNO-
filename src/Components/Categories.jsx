import { Container, Typography, Grid, Card, CardMedia } from "@mui/material";
import React, { useRef } from "react";
import { Box, IconButton } from "@mui/material";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import cake1 from "../assets/Images/shopcake1.png";
import cake2 from "../assets/Images/shopcake2.png";
import cake3 from "../assets/Images/shopcake3.png";
import cake4 from "../assets/Images/shopcake4.png";
import cake5 from "../assets/Images/shopcake5.png";
import cake6 from "../assets/Images/shopcake6.png";
import cake7 from "../assets/Images/shopcake7.png";
import cake8 from "../assets/Images/shopcake8.png";
import cake9 from "../assets/Images/shopcake9.png";
import cake10 from "../assets/Images/shopcake10.png";
import cake11 from "../assets/Images/shopcake11.png";
import cake12 from "../assets/Images/shopcake12.png";
import cake13 from "../assets/Images/shopcake13.png";





const categories = [
  {
    name: "Jungle Theme Cakes",
    image: cake1
  },
  {
    name: "Wedding Cakes",
    image: cake2
  },
  {
    name: "Fondant Theme Cakes",
    image: cake3
  },
  {
    name: "Boss Baby Cakes",
    image:cake4
  },
  {
    name: "Barbie Doll Cakes",
    image: cake5
  },
  {
    name: "Heart Shape Cakes",
    image: cake6
  },
   {
    name: "Heart Shape Cakes",
    image: cake7
  },
   {
    name: "Heart Shape Cakes",
    image: cake8
  },
   {
    name: "Heart Shape Cakes",
    image: cake9
  },
   {
    name: "Heart Shape Cakes",
    image: cake10
  },
   {
    name: "Heart Shape Cakes",
    image: cake11
  },
   {
    name: "Heart Shape Cakes",
    image: cake12
  },
   {
    name: "Heart Shape Cakes",
    image: cake13
  }
];

export default function Categories() {
  const scrollRef = useRef();
  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -300,
      behavior: "smooth"
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 300,
      behavior: "smooth"
    });
  };

  return (
    <Box sx={{width:"100vw",height:500,backgroundColor:"#f5f5f5"}}>
    <Container sx={{ py: { xs: 4, md: 8 } }}>
      <Box sx={{ px: { xs: 2, md: 6 } }}>

      <Typography  sx={{
        fontWeight: 700,
        mb: 4,
        fontSize: { xs: 18, md: 22 },
      }}variant="h5" textAlign="left">

       <b>SHOP BY MENU CATEGORIES</b>
      </Typography>

 <Box sx={{ width:"100%",position: "relative", background: "#f5f5f5", p: 2 }}>
      
      {/* Left Arrow */}
      <IconButton
        onClick={scrollLeft}
        sx={{
          position: "absolute",
          top: "50%",
          // left: 10,
          display: { xs: "none", md: "flex" },
          transform: "translateY(-50%)",
          background: "#fff"
        }}
      >
        <ArrowBackIos fontSize="small"/>
      </IconButton>

      {/* Images Container */}
      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          overflowX: "auto",
          scrollBehavior: "smooth",
           gap: { xs: 2, md: 4 },
          px: { xs: 1, md: 3 },
          "&::-webkit-scrollbar": {
      display: "none"
    },
    scrollbarWidth: "none",
        }}
      >
        {categories.map((item, index) => (
          <Box key={index} sx={{ textAlign: "center", minWidth: { xs: 120, sm: 150, md: 180}}}>
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: { xs: 120, sm: 150, md: 170 },
                objectFit: "cover",
                borderRadius: "12px",
                 minWidth: { xs: 140, sm: 160, md: 200 }
              }}
            />
            <Typography sx={{
                mt: 1,
                fontSize: { xs: 12, sm: 14 },
                fontWeight: 500,
              }}
>{item.name}</Typography>
          </Box>
        ))}
      </Box>

      {/* Right Arrow */}
      <IconButton
        onClick={scrollRight}
        sx={{
          position: "absolute",
          top: "50%",
          display: { xs: "none", md: "flex" },
           boxShadow: 2,
          zIndex: 2,
          right: -10,
          transform: "translateY(-50%)",
          background: "#fff"
        }}
      >
        <ArrowForwardIos fontSize="small"/>
      </IconButton>
    </Box>

</Box>
</Container>
</Box>

  );
}