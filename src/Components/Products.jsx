import {
  Container,
  Typography,
  Grid,
  Card,
  Box,
  CardMedia,
  CardContent,
  Button,
  IconButton
} from "@mui/material";
import React, { useRef } from "react";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import circle1 from "../assets/Images/circle1.jpg";
import circle2 from "../assets/Images/circle2.jpg";
import circle3 from "../assets/Images/circle3.jpg";
import circle4 from "../assets/Images/circle4.jpg";
import circle5 from "../assets/Images/circle5.jpg";
import circle6 from "../assets/Images/circle6.jpg";

import circle7 from "../assets/Images/circle7.jpg";
import cake1 from "../assets/Images/cake1.png";
import cake2 from "../assets/Images/cake2.jpg";
import cake3 from "../assets/Images/cake3.jpg";
import cake4 from "../assets/Images/cake4.jpg";
import cake5 from "../assets/Images/cake5.jpg";
import deliver from "../assets/Images/delivery.png";






const products = [
  {
     name: "BRNO Cakes",
    image: circle1,
    rating: 4.6,
    online: true
  },
  {
   name: "Mercury fresh1",
    image: circle2,
    rating: 4.6,
    online: true
  },
  {
    name: "Sams Cakes",
    image: circle3,
    rating: 4.6,
    online: true
  },
  {
    name: "Dems Cakes",
    image: circle4,
    rating: 4.6,
    online: true
  },
  {
    name: "BND Cakes",
    image: circle5,
    rating: 4.6,
    online: true
  },
  {
   name: "Sams Cakes",
    image: circle6,
    rating: 4.6,
    online: true
},
{
   name: "Sams Cakes",
    image: circle7,
    rating: 4.6,
    online: true
},
];

const shops = [
  {
    name: "Sams Cakes",
    image: circle1,
    rating: 4.6,
    category: "Desserts, Cakes, Snacks"
  },
  {
    name: "Mercury fresh1",
    image: circle2,
    rating: 0.0,
    category: "Desserts, Cakes, Snacks"
  },
   {
    name: "Mercury fresh1",
    image: circle3,
    rating: 0.0,
    category: "Desserts, Cakes, Snacks"
  },
   {
    name: "Mercury fresh1",
    image: circle4,
    rating: 0.0,
    category: "Desserts, Cakes, Snacks"
  },
   {
    name: "Mercury fresh1",
    image: circle5,
    rating: 0.0,
    category: "Desserts, Cakes, Snacks"
  },
   {
    name: "Mercury fresh1",
    image: circle6,
    rating: 0.0,
    category: "Desserts, Cakes, Snacks"
  },
   {
    name: "Mercury fresh1",
    image: circle7,
    rating: 0.0,
    category: "Desserts, Cakes, Snacks"
  },



];



export default function Products() {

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

    <Box sx={{width:"100vw",height:2300,backgroundColor:"#f5f5f5"}}>
    <Container sx={{ py: 5 }}>

   {/* <Container maxWidth={false} disableGutters sx={{ py: 2 }}> */}
  <Box sx={{ px: { xs: 2, md: 6 } }}>
    <Typography variant="h4" fontWeight={700} mb={5}>
      Top Cake Shops for you
    </Typography>

    <Box sx={{ position: "relative" }}>
      
      {/* Left Arrow */}
      <IconButton
        onClick={scrollLeft}
        sx={{
          position: "absolute",
          left: 0,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 2,
          bgcolor: "#fff",
          boxShadow: 2,
          "&:hover": { bgcolor: "#f5f5f5" },
          display: { xs: "none", md: "flex" }
        }}
      >
        <ArrowBackIos fontSize="small" />
      </IconButton>

      {/* Scroll Container */}
      <Box
        ref={scrollRef}
        sx={{
          display: "flex",
          gap: { xs: 2, md: 4 },
          overflowX: "auto",
          scrollBehavior: "smooth",
           px: { xs: 1, md: 6 },

          // Hide scrollbar
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none"
        }}
      >
        {products.map((item, index) => (
  <Box
    key={index}
    sx={{
      minWidth: { xs: 120, sm: 150, md: 160 },
      textAlign: "center",
      cursor: "pointer"
    }}
  >
    {/* Circle Image */}
    <Box
      component="img"
      src={item.image}
      alt={item.name}
      sx={{
        width: { xs: 90, sm: 120, md: 140 },
            height: { xs: 90, sm: 120, md: 140 },
        borderRadius: "50%",
        objectFit: "cover",
        mx: "auto",
        transition: "0.3s",
        "&:hover": {
          transform: "scale(1.05)"
        }
      }}
    />

    {/* Shop Name */}
    <Typography mt={2} fontWeight={600}fontSize={{ xs: 13, md: 15 }}>
      {item.name}
    </Typography>

    {/* Rating */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 0.5,
        mt: 0.5
      }}
    >
      <span style={{ color: "#f4b400" }}>★</span>
      <Typography fontSize={14}>{item.rating}</Typography>
    </Box>

    {/* Online Status */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 0.5,
        mt: 0.5
      }}
    >
      <Box
        sx={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          bgcolor: item.online ? "green" : "gray"
        }}
      />
      <Typography fontSize={13}>
        {item.online ? "Online" : "Offline"}
      </Typography>
    </Box>
  </Box>
        ))}
      </Box>

      {/* Right Arrow */}
      <IconButton
        onClick={scrollRight}
        sx={{
          position: "absolute",
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 2,
          bgcolor: "#fff",
          boxShadow: 2,
          "&:hover": { bgcolor: "#f5f5f5" },
          display: { xs: "none", md: "flex" }
        }}
      >
        <ArrowForwardIos fontSize="small" />
      </IconButton>

    </Box>
  </Box>
</Container>
 <Grid container spacing={4} sx={{ px: { xs: 2, md: 6 }, py: 6}}>
 {/* <Grid container spacing={3}> */}
  {shops.map((shop, index) => (
    <Grid item
  xs={12}
  sm={6}
  md={4}
  lg={3}
  key={index}
  sx={{ display: "flex" }}
>
      <Box
        sx={{
          width:"100%",
          borderRadius: 4,
          display: "flex",
    flexDirection: "column",
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          overflow: "hidden",
          bgcolor: "#fff",
          transition: "0.3s",
          "&:hover": {
            transform: "translateY(-5px)",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)"
          }
        }}
      >
        {/* Image */}
        <Box sx={{ position: "relative" }}>
          <Box
            component="img"
            src={shop.image}
            alt={shop.name}
            sx={{
              width: "100%",
              height: 200,
              objectFit: "cover",
              borderTopLeftRadius: 16,
      borderTopRightRadius: 16
            }}
          />

          {/* Rating Badge */}
          <Box
            sx={{
              position: "absolute",
              bottom: 10,
              right: 10,
              bgcolor: "#4caf50",
              color: "#fff",
              px: 1,
              py: 0.3,
              borderRadius: 1,
              fontSize: 13,
              fontWeight: 600
            }}
          >
            ★ {shop.rating}
          </Box>
        </Box>

        {/* Content */}
        <Box sx={{ p: 2 ,flexGrow: 1  }}>
          <Typography fontWeight={600} fontSize={16}>
            {shop.name}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            mt={0.5}
          >
            {shop.category}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            mt={1}
          >
            Enable location for ETA
          </Typography>
        </Box>
      </Box>
    </Grid>
  ))}
</Grid>
<Box sx={{ px: { xs: 2, md: 8 }, py: 6, background: "#f5f5f5" }}>

  <Typography
    textAlign="center"
    fontWeight={700}
    mb={5}
    fontSize={{ xs: 20, md: 28 }}
  >
    FIND YOUR PERFECT CAKE, BAKED JUST{" "}
    <span style={{ color: "red" }}>FOR YOU!</span>
  </Typography>
  <Grid container spacing={3}>

    {/* LEFT COLUMN */}
    <Grid item xs={12} md={3}>
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      gap: 3
    }}
  >
    {[cake1, cake2].map((img, i) => (
      <Box
        key={i}
        component="img"
        src={img}
        sx={{
          width: "100%",
          height: 200,
          objectFit: "cover",
          borderRadius: 3
        }}
      />
    ))}
  </Box>
</Grid>
    {/* CENTER BIG IMAGE */}
    <Grid item xs={12} md={6}>
      <Box
        component="img"
        src={cake3}
        sx={{
          width: "100%",
          height: { xs: 250, md: 420 },
          objectFit: "cover",
          borderRadius: 3
        }}
      />
    </Grid>

    {/* RIGHT COLUMN */}
   <Grid item xs={12} md={3}>
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      gap: 3
    }}
  >
    {[cake4, cake5].map((img, i) => (
      <Box
        key={i}
        component="img"
        src={img}
        sx={{
          width: "100%",
          height: 200,
          objectFit: "cover",
          borderRadius: 3
        }}
      />
    ))}
  </Box>
</Grid>
  </Grid>
</Box>
<Box
  sx={{
    background: "linear-gradient(to right, #ffffff, #f3f6ff)",
    py: 8,
    px: { xs: 2, md: 10 }
  }}
>
  <Box sx={{ width: "100%" }}>
<Grid
  container
  spacing={6}
  alignItems="center"
>

  {/* LEFT TEXT */}
  <Grid item xs={12} sm={6}>
    <Box sx={{ml:10,textAlign:"center"}}>
    <Typography variant="h6"sx={{color:"red"}}>FRESH CAKES AND DESSERTS</Typography><br/>
    
      <Typography variant="h3">
        Order Delicious <br/>Cakes Anytime<br />
        <span style={{ color: "red" }}>Delivered Fresh</span>
      </Typography>

       <Typography mt={2} color="text.secondary">
        From birthday cakes to custom designs, enjoy freshly baked cakes
        <br/>made with premium ingredients and delivered safely to your doorstep.
      </Typography>
      <Box mt={4} display="flex" gap={2}>
        <Button variant="outlined">Contact Us</Button>
        <Button variant="contained" color="error">
          Order
        </Button>
    </Box>
    </Box>
  </Grid>

  {/* RIGHT IMAGE */}
  <Grid item xs={12} sm={6}>
    <Box
      component="img"
      src={deliver}
      sx={{
        width: "100%",
        height: "auto",
        objectFit: "contain"
      }}
    />
  </Grid>

</Grid>
  </Box>
  <Box></Box>
</Box>
</Box>


  );
}