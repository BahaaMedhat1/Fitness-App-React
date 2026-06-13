import { Box, Stack, Typography } from "@mui/material";

function HeroBanner() {
  return (
    <Box
      sx={{ mt: { lg: "212px", xs: "70px" }, ml: { sm: "50px" } }}
      position="relative"
      p="20px"
    >
      <Typography
        sx={{
          color: "#ff2625",
          fontWeight: "600",
          fontSize: "26px",
        }}
      >
        Fitness Club
      </Typography>
      <Typography
        sx={{
          fontWeight: "700",
          fontSize: { lg: "44px", xs: "40px" },
        }}
      >
        Sweat, Smile <br /> and Repeat
      </Typography>
      <Typography
        sx={{
          fontSize: "22px",
          lineHeight: "35px",
        }}
      >
        Check out the most effective exercises
      </Typography>
    </Box>
  );
}

export default HeroBanner;
