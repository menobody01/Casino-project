import { Box, CircularProgress } from "@mui/material";

export const OverlaySpinner = () => {
  return (
    <Box
      position="absolute"
      left={0}
      right={0}
      top={0}
      bottom={0}
      sx={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      display="flex"
      justifyContent="center"
      alignItems="center"
      zIndex={999}
    >
      <CircularProgress />
    </Box>
  );
};
