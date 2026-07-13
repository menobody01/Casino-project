import { Box } from "@mui/material";
import React from "react";

export const Flag = ({ imageUrl }) => {
  return (
    <Box
      width="45px"
      height="25px"
      sx={{
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    />
  );
};
