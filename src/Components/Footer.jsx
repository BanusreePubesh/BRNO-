// import { Box, Container, Typography, Grid } from "@mui/material";

// export default function Footer() {
//   return (
//     <Box sx={{ backgroundColor: "#111", color: "white", py: 6 }}>
//       <Container>
//         <Grid container spacing={4}>
//           <Grid item xs={12} md={4}>
//             <Typography variant="h6">Brno Cake</Typography>
//             <Typography variant="body2">
//               Premium handcrafted cakes for every occasion.
//             </Typography>
//           </Grid>

//           <Grid item xs={12} md={4}>
//             <Typography variant="h6">Quick Links</Typography>
//             <Typography>Home</Typography>
//             <Typography>Cakes</Typography>
//             <Typography>Contact</Typography>
//           </Grid>

//           <Grid item xs={12} md={4}>
//             <Typography variant="h6">Contact</Typography>
//             <Typography>Chennai, India</Typography>
//             <Typography>+91 9876543210</Typography>
//           </Grid>
//         </Grid>
//       </Container>
//     </Box>
//   );
// }


import { Box, Container, Typography,Avatar } from "@mui/material";
import { keyframes } from "@mui/system";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
`;

const DeliveryIcon = () => (
  <svg viewBox="0 0 80 80" width="80" height="80" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="20" cy="62" r="6" />
    <circle cx="56" cy="62" r="6" />
    <path d="M14 62H8V28l12-14h32l10 14v20H26" />
    <path d="M26 62H14" />
    <path d="M50 62h12" />
    <path d="M8 42h54" />
    <path d="M32 14v28" />
    <path d="M20 20h8" />
    <circle cx="40" cy="18" r="8" />
    <path d="M37 15l3 3 5-5" />
  </svg>
);

const FreshnessIcon = () => (
  <svg viewBox="0 0 80 80" width="80" height="80" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="40" cy="40" r="28" />
    <path d="M40 12 A28 28 0 0 1 68 40" />
    <polyline points="54,26 40,40 32,32" />
    <path d="M25 10 Q40 4 55 10" />
    <path d="M70 25 Q76 40 70 55" />
    <path d="M55 70 Q40 76 25 70" />
    <path d="M10 55 Q4 40 10 25" />
  </svg>
);

const SecurityIcon = () => (
  <svg viewBox="0 0 80 80" width="80" height="80" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="10" y="36" width="60" height="34" rx="5" />
    <path d="M20 36V26a20 20 0 0 1 40 0v10" />
    <circle cx="40" cy="53" r="7" />
    <line x1="40" y1="60" x2="40" y2="66" />
    <circle cx="58" cy="22" r="8" />
    <path d="M55 22l2 2 4-4" />
  </svg>
);

const SupportIcon = () => (
  <svg viewBox="0 0 80 80" width="80" height="80" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="40" cy="30" r="18" />
    <path d="M26 46 Q16 52 14 64h52 Q64 52 54 46" />
    <circle cx="40" cy="30" r="6" />
    <circle cx="62" cy="54" r="12" fill="#1a2e5a" />
    <text x="62" y="58" textAnchor="middle" fontSize="10" fill="white" stroke="none" fontWeight="bold">24</text>
  </svg>
);

const features = [
  {
    icon: <DeliveryIcon />,
    title: "Super Fast Delivery",
    description:
      "Products reach your doorstep faster than ever, with reliable, safe, and express delivery options.",
  },
  {
    icon: <FreshnessIcon />,
    title: "Freshness & Fast Support Guarantee",
    description:
      "Every BRNO Cake is freshly prepared and delivered with care. Any concern raised will be addressed promptly and resolved within 2 hours.",
  },
  {
    icon: <SecurityIcon />,
    title: "Security Payment",
    description:
      "All transactions are encrypted and 100% secure for worry-free shopping.",
  },
  {
    icon: <SupportIcon />,
    title: "24/7 Support",
    description:
      "Our customer support team is available around the clock to assist you anytime, anywhere.",
  },
];

export default function FeaturesSection() {
  return (
    <Box>
    <Box
      sx={{
        background: "linear-gradient(135deg, #0d1b3e 0%, #1a2e5a 60%, #0f2347 100%)",
        py: { xs: 8, md: 10 },
        px: 2,
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(212,175,55,0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(255,255,255,0.03) 0%, transparent 50%)",
          pointerEvents: "none",
        },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 4,
          }}
        >
          {features.map((feature, index) => (
            <Box
              key={index}
              sx={{
                flex: "1 1 200px",
                maxWidth: 260,
                textAlign: "center",
                px: 2,
                animation: `${fadeUp} 0.6s ease forwards`,
                animationDelay: `${index * 0.15}s`,
                opacity: 0,
                "&:hover .icon-wrapper": {
                  animation: `${pulse} 0.6s ease`,
                },
              }}
            >
              <Box
                className="icon-wrapper"
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  mb: 2.5,
                  height: 100,
                }}
              >
                {feature.icon}
              </Box>
              <Typography
                variant="h6"
                sx={{
                  color: "#d4af37",
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: { xs: "1.05rem", md: "1.1rem" },
                  mb: 1.5,
                  lineHeight: 1.3,
                }}
              >
                {feature.title}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(255,255,255,0.78)",
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "0.88rem",
                  lineHeight: 1.75,
                }}
              >
                {feature.description}
              </Typography>
            </Box>
          ))}
        </Box>
        
      </Container>
      
    </Box>
    1
    </Box>
  );
}