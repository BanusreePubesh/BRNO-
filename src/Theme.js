import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#E91E63",       // Elegant Rose
      light: "#FCE4EC",      // Blush
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#3E2723",       // Chocolate Brown
    },
    background: {
      default: "#FFF8F3",    // Warm Cream
      paper: "#ffffff",
    },
    text: {
      primary: "#2E2E2E",
    },
  },

  typography: {
    fontFamily: "'Playfair Display', 'Poppins', serif",
    h2: {
      fontWeight: 700,
      color: "#3E2723",
    },
    h3: {
      fontWeight: 600,
      color: "#3E2723",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 12,
  },
});

export default theme;