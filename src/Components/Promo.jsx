import { Box, Typography, Button, Container } from "@mui/material";

export default function Promo() {
  return (
     <Box sx={{ py: 10, backgroundColor: "#4a2c2a", color: "white" }}>
      <Container sx={{ textAlign: "center" }}>
        <Typography variant="h4" mb={3}>
          Get 20% Off on First Order
        </Typography>
        <Button variant="contained" color="primary">
          Order Now
        </Button>
      </Container> 
    </Box>

  
  );
}