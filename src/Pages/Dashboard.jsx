import { useState } from "react";
import {
  Box, Typography, Avatar, Chip, Card, CardContent, Grid,
  List, ListItem, ListItemIcon, ListItemText, Divider, Button,
  Badge, Paper, IconButton
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  ShoppingCart,
  Cancel,
  Payment,
  LocationOn,
  Settings,
  Inventory,
  LocalOffer,
  Help,
  Logout,
  Download,
  Storefront,
  Map,
  Support,
  ChevronRight,
  Notifications,
  Favorite,
  Search,
} from "@mui/icons-material";

const navItems = [
  { label: "Dashboard", icon: <DashboardIcon />, active: true },
  { label: "My Orders", icon: <ShoppingCart />, badge: 0 },
  { label: "Cancelled Orders", icon: <Cancel /> },
  { label: "Pending Payments", icon: <Payment /> },
  { label: "Address Book", icon: <LocationOn /> },
  { label: "Account Settings", icon: <Settings /> },
  { label: "My Products", icon: <Inventory /> },
  { label: "Active Coupons", icon: <LocalOffer /> },
  { label: "Help & Support", icon: <Help /> },
];

const stats = [
  { label: "Active Orders", value: 0, icon: <ShoppingCart sx={{ fontSize: 36, color: "#6366f1" }} />, border: "#6366f1" },
  { label: "Downloads", value: 0, icon: <Download sx={{ fontSize: 36, color: "#22c55e" }} />, border: "#22c55e" },
  { label: "Cart Items", value: 0, icon: <ShoppingCart sx={{ fontSize: 36, color: "#f97316" }} />, border: "#f97316" },
];

const quickActions = [
  { label: "View Orders", icon: <ShoppingCart fontSize="large" /> },
  { label: "Manage Address", icon: <Map fontSize="large" /> },
  { label: "My Products", icon: <Storefront fontSize="large" /> },
  { label: "Get Help", icon: <Support fontSize="large" /> },
];

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <Box sx={{ fontFamily: "'Nunito', sans-serif", bgcolor: "#f5f6fa", minHeight: "100vh" }}>
      {/* Top navbar */}
      <Box sx={{
        bgcolor: "#fff", px: 3, py: 1.5,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 100
      }}>
        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box sx={{
            bgcolor: "#7c3aed", borderRadius: 1.5, px: 1.5, py: 0.5,
            display: "flex", gap: "3px", alignItems: "center"
          }}>
            {[1,2,3,4].map(i => (
              <Box key={i} sx={{ width: 4, height: 16 + i * 3, bgcolor: "#fff", borderRadius: 1 }} />
            ))}
          </Box>
          <Typography sx={{ fontWeight: 900, fontSize: 20, color: "#1a1a2e", letterSpacing: 1 }}>BRNO</Typography>
        </Box>

        {/* Search */}
        <Box sx={{
          display: "flex", alignItems: "center", gap: 1,
          bgcolor: "#f5f6fa", borderRadius: 3, px: 2, py: 0.8, width: 280
        }}>
          <Search sx={{ color: "#999", fontSize: 18 }} />
          <Typography sx={{ color: "#aaa", fontSize: 13 }}>Search for restaurant, cuisine...</Typography>
        </Box>

        {/* Right actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Button variant="outlined" size="small"
            sx={{ borderColor: "#7c3aed", color: "#7c3aed", borderRadius: 2, fontWeight: 700, fontSize: 12 }}>
            Track Order
          </Button>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, cursor: "pointer" }}>
            <Avatar sx={{ width: 30, height: 30, bgcolor: "#7c3aed", fontSize: 13 }}>B</Avatar>
            <Typography sx={{ fontWeight: 700, fontSize: 13, color: "#333" }}>Banusree</Typography>
          </Box>
          <IconButton size="small"><ShoppingCart sx={{ color: "#555" }} /></IconButton>
          <IconButton size="small"><Favorite sx={{ color: "#555" }} /></IconButton>
        </Box>
      </Box>

      {/* Announcement bar */}
      <Box sx={{ bgcolor: "#1a1a2e", py: 0.7, textAlign: "center" }}>
        <Typography sx={{ color: "#fff", fontSize: 12 }}>
          💜 Custom designs on request | <span style={{ color: "#f97316", fontWeight: 700, cursor: "pointer" }}>Order Now</span>
        </Typography>
      </Box>

      {/* Page header */}
      <Box sx={{ bgcolor: "#fff", px: 4, py: 2.5, borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography sx={{ fontSize: 26, fontWeight: 800, color: "#1a1a2e" }}>My Account</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography sx={{ fontSize: 13, color: "#999" }}>Dashboard</Typography>
          <ChevronRight sx={{ fontSize: 14, color: "#999" }} />
          <Typography sx={{ fontSize: 13, color: "#7c3aed", fontWeight: 700 }}>Account</Typography>
        </Box>
      </Box>

      {/* Main content */}
      <Box sx={{ px: 4, py: 3, display: "flex", gap: 3 }}>
        {/* Sidebar */}
        <Box sx={{ width: 240, flexShrink: 0 }}>
          <Paper elevation={0} sx={{ borderRadius: 3, overflow: "hidden", border: "1px solid #eee" }}>
            {/* Profile section */}
            <Box sx={{ bgcolor: "#7c3aed", py: 3, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Avatar
                sx={{ width: 70, height: 70, mb: 1, border: "3px solid rgba(255,255,255,0.4)" }}
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Banusree"
              />
              <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: 15 }}>Banusree</Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>Member since February 26, 2026</Typography>
            </Box>

            {/* Nav items */}
            <List sx={{ p: 1 }}>
              {navItems.map((item) => (
                <ListItem
                  key={item.label}
                  button
                  onClick={() => setActiveNav(item.label)}
                  sx={{
                    borderRadius: 2, mb: 0.3, cursor: "pointer",
                    bgcolor: activeNav === item.label ? "#7c3aed" : "transparent",
                    "&:hover": { bgcolor: activeNav === item.label ? "#7c3aed" : "#f5f3ff" },
                    transition: "all 0.2s",
                    py: 1,
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: activeNav === item.label ? "#fff" : "#7c3aed" }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: 13, fontWeight: activeNav === item.label ? 700 : 500,
                      color: activeNav === item.label ? "#fff" : "#444",
                    }}
                  />
                  {item.badge !== undefined && (
                    <Chip label={item.badge} size="small" sx={{ bgcolor: "#7c3aed", color: "#fff", fontSize: 10, height: 18 }} />
                  )}
                </ListItem>
              ))}
              <Divider sx={{ my: 1 }} />
              <ListItem button sx={{ borderRadius: 2, cursor: "pointer", "&:hover": { bgcolor: "#fff0f0" } }}>
                <ListItemIcon sx={{ minWidth: 36, color: "#ef4444" }}><Logout /></ListItemIcon>
                <ListItemText primary="Logout" primaryTypographyProps={{ fontSize: 13, fontWeight: 600, color: "#ef4444" }} />
              </ListItem>
            </List>
          </Paper>
        </Box>

        {/* Right panel */}
        <Box sx={{ flex: 1 }}>
          {/* Welcome card */}
          <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3, border: "1px solid #eee" }}>
            <Typography sx={{ fontWeight: 800, fontSize: 18, color: "#1a1a2e", mb: 0.5 }}>
              Welcome back, Banusree! 👋
            </Typography>
            <Typography sx={{ color: "#777", fontSize: 13, lineHeight: 1.7 }}>
              From your account dashboard you can view your recent orders, manage your shipping and billing addresses, and edit your password and account details.
            </Typography>
          </Paper>

          {/* Stats row */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {stats.map((stat) => (
              <Grid item xs={4} key={stat.label}>
                <Paper elevation={0} sx={{
                  p: 2.5, borderRadius: 3, border: `1.5px solid ${stat.border}22`,
                  borderLeft: `4px solid ${stat.border}`, display: "flex",
                  justifyContent: "space-between", alignItems: "center",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": { transform: "translateY(-2px)", boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }
                }}>
                  <Box>
                    <Typography sx={{ fontSize: 11, color: "#999", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>
                      {stat.label}
                    </Typography>
                    <Typography sx={{ fontSize: 32, fontWeight: 900, color: "#1a1a2e", lineHeight: 1.2 }}>
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{
                    bgcolor: `${stat.border}15`, p: 1.5, borderRadius: 2
                  }}>
                    {stat.icon}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* Quick Actions */}
          <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3, border: "1px solid #eee" }}>
            <Typography sx={{ fontWeight: 800, fontSize: 15, color: "#1a1a2e", mb: 2 }}>Quick Actions</Typography>
            <Grid container spacing={2}>
              {quickActions.map((action) => (
                <Grid item xs={3} key={action.label}>
                  <Box sx={{
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 1,
                    p: 2, borderRadius: 3, cursor: "pointer", border: "1.5px solid #eee",
                    transition: "all 0.2s",
                    "&:hover": { borderColor: "#7c3aed", bgcolor: "#f5f3ff", transform: "translateY(-2px)" }
                  }}>
                    <Box sx={{ color: "#7c3aed" }}>{action.icon}</Box>
                    <Typography sx={{ fontSize: 12, fontWeight: 700, color: "#444", textAlign: "center" }}>
                      {action.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* Special Offer */}
          <Paper elevation={0} sx={{
            borderRadius: 3, overflow: "hidden",
            background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #ec4899 100%)",
            p: 3, display: "flex", alignItems: "center", justifyContent: "space-between"
          }}>
            <Box>
              <Typography sx={{ color: "#fff", fontWeight: 900, fontSize: 20, mb: 0.5 }}>
                🎉 Special Offer!
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.85)", fontSize: 13 }}>
                Get 20% off on your next order with code:{" "}
                <Box component="span" sx={{
                  bgcolor: "rgba(255,255,255,0.2)", px: 1, py: 0.2, borderRadius: 1,
                  fontWeight: 800, fontFamily: "monospace", fontSize: 14
                }}>
                  WELCOME20
                </Box>
              </Typography>
            </Box>
            <Button variant="contained" sx={{
              bgcolor: "#fff", color: "#7c3aed", fontWeight: 800, borderRadius: 2,
              px: 3, "&:hover": { bgcolor: "#f5f3ff" }, boxShadow: "none"
            }}>
              Shop Now
            </Button>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}