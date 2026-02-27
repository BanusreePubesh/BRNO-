import { ThemeProvider } from "@mui/material/styles";
import theme from "./Theme";
// import Demohome from "./Pages/Demohome";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import Home from "./Pages/Home";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Routes>
      {/* <Route path="/" element={<Demohome />} /> */}
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
    </ThemeProvider>
  );
}

export default App