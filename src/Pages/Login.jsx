import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Link,
  InputAdornment,
  IconButton
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";


function Login() {
    const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <Box sx={{ backgroundColor: "#f5f5f5", minHeight: "100vh", py: 6 }}>
      
      {/* Page Header */}
      <Container>
        <Typography variant="h4" fontWeight="bold" mb={1}>
          Login
        </Typography>

        {/* Breadcrumb */}
        <Typography variant="body2" color="text.secondary" align="right">
          Home &gt; <span style={{ color: "#ef3e36" }}>Login</span>
        </Typography>
      </Container>

      {/* Login Card */}
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Paper
          elevation={0}
          sx={{
            p: 5,
            border: "1px solid #e0e0e0",
            borderRadius: 2
          }}
        >
          <Typography
            variant="h6"
            align="center"
            fontWeight="bold"
            mb={3}
          >
            Login
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Username or email address *"
              name="username"
              margin="normal"
              value={formData.username}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Password *"
              name="password"
              type={showPassword ? "text" : "password"}
              margin="normal"
              value={formData.password}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <Box mt={3} display="flex" alignItems="center">
              <Button
              onClick={() => navigate("/dashboard")}
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: "#ef3e36",
                  px: 4,
                  py: 1.2,
                  "&:hover": { backgroundColor: "#d7322a" }
                }}
              >
                Login
              </Button>

              <Link
                href="/register"
                underline="none"
                sx={{ ml: 4, fontWeight: 500 }}
              >
                User Register
              </Link>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default Login;