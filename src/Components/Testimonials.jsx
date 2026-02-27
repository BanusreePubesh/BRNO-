import { Box, Container, Typography, Avatar } from "@mui/material";
import { keyframes } from "@mui/system";

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

const floatA = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
`;

const floatB = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(10px); }
`;

// Placeholder avatar images using UI Avatars
const avatars = [
  "https://i.pravatar.cc/150?img=11",
  "https://i.pravatar.cc/150?img=5",
  "https://i.pravatar.cc/150?img=9",
  "https://i.pravatar.cc/150?img=20",
  "https://i.pravatar.cc/150?img=32",
  "https://i.pravatar.cc/150?img=47",
];

const chefImg = "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80";
const person1 = "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&q=80";
const person2 = "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300&q=80";

export default function Testimonials() {
  return (
    <Box sx={{ backgroundColor: "#fff", py: { xs: 5, sm: 6, md: 10 }, overflow: "hidden" }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            gap: { xs: 4, sm: 6, md: 8 },
          }}
        >
          {/* ── LEFT CONTENT ── */}
          <Box
            sx={{
              mb: { xs: 4, md: 0 },
              flex: 1,
              animation: `${fadeUp} 0.7s ease forwards`,
              opacity: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: { xs: "center", md: "flex-start" },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            {/* Label */}
            <Typography
              sx={{
                color: "#e67e22",
                fontFamily: "'Lato', sans-serif",
                fontWeight: 700,
                fontSize: "0.8rem",
                letterSpacing: 2,
                textTransform: "uppercase",
                mb: 1,
              }}
            >
              Satisfied Clients
            </Typography>

            {/* Heading */}
            <Typography
              variant="h3"
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 800,
                color: "#1a2e5a",
                fontSize: { xs: "1.75rem", sm: "2rem", md: "2.6rem" },
                mb: { xs: 2.5, md: 3 },
                lineHeight: 1.2,
              }}
            >
              What our clients say
            </Typography>

            {/* Brand logo placeholder */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 2.5,
              }}
            >
              <Box
                component="img"
                src="https://www.brnocake.com/favicon.ico"
                alt="Organic"
                onError={(e) => { e.target.style.display = "none"; }}
                sx={{ width: 44, height: 44, objectFit: "contain" }}
              />
              <Typography
                sx={{
                  fontFamily: "'Lato', sans-serif",
                  color: "#888",
                  fontSize: "0.85rem",
                }}
              >
                Organic
              </Typography>
            </Box>

            {/* Testimonial text */}
            <Typography
              sx={{
                fontFamily: "'Lato', sans-serif",
                color: "#1a2e5a",
                fontSize: { xs: "0.9rem", sm: "0.95rem", md: "1rem" },
                lineHeight: 1.85,
                mb: 3.5,
                maxWidth: 520,
              }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua reader will be distracted
              by the readable content
            </Typography>

            {/* Author */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: { xs: 3, md: 4 } }}>
              <Avatar
                src={avatars[0]}
                sx={{ width: { xs: 44, md: 52 }, height: { xs: 44, md: 52 }, border: "2px solid #1a2e5a" }}
              />
              <Typography
                sx={{
                  fontFamily: "'Lato', sans-serif",
                  color: "#666",
                  fontSize: "0.9rem",
                }}
              >
                Senior Chef
              </Typography>
            </Box>

            {/* Other reviewer avatars */}
            <Box sx={{ display: "flex", gap: 1.2 }}>
              {avatars.slice(1, 4).map((src, i) => (
                <Avatar
                  key={i}
                  src={src}
                  sx={{
                    width: { xs: 36, md: 44 },
                    height: { xs: 36, md: 44 },
                    border: "2px solid #e0e0e0",
                    cursor: "pointer",
                    transition: "transform 0.2s",
                    "&:hover": { transform: "scale(1.15)" },
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* ── RIGHT COLLAGE ── */}
          <Box
            sx={{
              flex: 1,
              position: "relative",
              height: { xs: 320, sm: 380, md: 480 },
              width: "100%",
              animation: `${fadeUp} 0.7s ease 0.2s forwards`,
              opacity: 0,
            }}
          >
            {/* Central chef card */}
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: {
  xs: "translate(-50%, -50%)",
  md: "translate(-55%, -50%)"
},
                width: { xs: 140, sm: 180, md: 220 },
                height: { xs: 190, sm: 240, md: 290 },
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 16px 48px rgba(0,0,0,0.18)",
                animation: `${floatA} 4s ease-in-out infinite`,
                zIndex: 2,
              }}
            >
              <Box
                component="img"
                src={chefImg}
                alt="Chef"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>

            {/* Top-right portrait */}
            <Box
              sx={{
                position: "absolute",
                top: { xs: 0, sm: 5, md: 10 },
                right: { xs: 0, sm: 5, md: 10 },
                width: { xs: 100, sm: 130, md: 160 },
                height: { xs: 80, sm: 100, md: 120 },
                borderRadius: "14px",
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                animation: `${floatB} 5s ease-in-out infinite`,
                zIndex: 3,
              }}
            >
              <Box
                component="img"
                src={person1}
                alt="Client"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>

            {/* Bottom-right portrait */}
            <Box
              sx={{
                position: "absolute",
                bottom: { xs: 10, sm: 15, md: 20 },
                right: { xs: 0, sm: 5, md: 10 },
                width: { xs: 100, sm: 130, md: 160 },
                height: { xs: 80, sm: 100, md: 120 },
                borderRadius: "14px",
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                animation: `${floatA} 6s ease-in-out infinite`,
                zIndex: 3,
              }}
            >
              <Box
                component="img"
                src={person2}
                alt="Client"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>

            {/* Floating avatars */}
            {[
              { src: avatars[1], top: "5%", left: "12%", delay: "0s" },
              { src: avatars[2], bottom: "18%", left: "5%", delay: "1s" },
              { src: avatars[3], bottom: "5%", left: "38%", delay: "2s" },
            ].map((av, i) => (
              <Avatar
                key={i}
                src={av.src}
                sx={{
                  position: "absolute",
                  top: av.top,
                  bottom: av.bottom,
                  left: av.left,
                  width: { xs: 36, sm: 44, md: 56 },
                  height: { xs: 36, sm: 44, md: 56 },
                  display: { xs: "none", sm: "block" },
                  border: "3px solid white",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                  animation: `${floatB} 4s ease-in-out ${av.delay} infinite`,
                  zIndex: 4,
                }}
              />
            ))}

            {/* Decorative circle */}
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: { xs: 190, sm: 260, md: 320 },
                height: { xs: 190, sm: 260, md: 320 },
                borderRadius: "50%",
                border: "1px solid rgba(26,46,90,0.08)",
                zIndex: 1,
              }}
            />
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: { xs: 250, sm: 340, md: 420 },
                height: { xs: 250, sm: 340, md: 420 },
                borderRadius: "50%",
                border: "1px dashed rgba(26,46,90,0.06)",
                zIndex: 1,
              }}
            />

            {/* Dot accents */}
            {[
              { top: "28%", right: "28%", color: "#e91e8c" },
              { bottom: "32%", left: "28%", color: "#1a2e5a" },
              { top: "60%", right: "18%", color: "#e67e22" },
            ].map((dot, i) => (
              <Box
                key={i}
                sx={{
                  position: "absolute",
                  top: dot.top,
                  bottom: dot.bottom,
                  right: dot.right,
                  left: dot.left,
                  width: { xs: 6, md: 10 },
                  height: { xs: 6, md: 10 },
                  borderRadius: "50%",
                  backgroundColor: dot.color,
                  opacity: 0.7,
                  zIndex: 5,
                }}
              />
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
