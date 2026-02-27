import React, { useState } from "react";
import {
  Box,
  Container,
  TextField,
  Typography,
  Button,
  Paper,
  Link
} from "@mui/material";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    mobile: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    
    <Box sx={{ backgroundColor: "#ffff", minHeight: "100vh", py: 6 }}>
      
      {/* Page Title */}
      <Box display='flex' sx={{width:"100%",height:80,backgroundColor:"#f5f5f5"}}>
        <Typography variant="h4" fontWeight="bold">
          Register
        </Typography>
                   <Typography variant="body2" color="text.secondary"sx={{alignItems:"center",justifyContent:"center"}}>
                    Home &gt; <span style={{ color: "#ef3e36" }}>Register</span>
                  </Typography>

      </Box>

      {/* Registration Card */}
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            p: 5,
            borderRadius: 2,
            border: "1px solid #e0e0e0"
          }}
        >
          <Typography
            variant="h6"
            align="center"
            fontWeight="bold"
            mb={3}
          >
            Registration
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Username *"
              name="username"
              margin="normal"
              value={formData.username}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Email address *"
              name="email"
              type="email"
              margin="normal"
              value={formData.email}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Password *"
              name="password"
              type="password"
              margin="normal"
              value={formData.password}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Mobile *"
              name="mobile"
              margin="normal"
              value={formData.mobile}
              onChange={handleChange}
            />

            <Box mt={3} display="flex" alignItems="center">
              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: "#ef3e36",
                  px: 4,
                  py: 1.2,
                  "&:hover": { backgroundColor: "#d7322a" }
                }}
              >
                Register
              </Button>

              <Link
                href="/login"
                underline="none"
                sx={{ ml: 4, fontWeight: 500 }}
              >
                User Login
              </Link>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default Register;