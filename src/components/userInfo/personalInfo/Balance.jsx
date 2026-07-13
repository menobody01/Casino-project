import React from "react";
import { Box, Typography, Avatar } from "@mui/material";
import coinImage from "../../../assets/media/Coin@2x.webp";
import { convertCentsToCurrencyString } from "../../../features/common_funcs";

export const Balance = ({
  balance,
  currency,
  dark = true,
  boxFontSize,
  hideBackground = false,
  background,
  border,
  hideIcon = false
}) => {
  const bg = background || (dark
    ? "radial-gradient(117% 100% at 51% 100%, rgb(20, 25, 49), rgb(15, 19, 40) 56.5%, rgb(5, 9, 30) 100%)"
    : "linear-gradient(-61.00deg, rgba(28, 34, 63, 0.7) 41.978%, rgba(40, 47, 79, 0.7) 99.305%)"
  );

  const br = border || "1px solid rgba(228, 233, 248, 0.1)";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        borderRadius: "10px",
        marginRight: "15px",
        border: br,
        ...(!hideBackground && {
          background: bg,
          padding: "5px 10px",
        }),
        width: "fit-content",
        minWidth: "100px",
      }}
    >
      {!hideIcon && (
        <Avatar
          src={coinImage}
          variant="square"
          sx={{ width: 24, height: 24, marginRight: 1 }}
        />
      )}

      <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <Typography sx={{ color: "white", fontWeight: 500, fontSize: boxFontSize }}>
          {convertCentsToCurrencyString(balance)} $
        </Typography>

      </Box>
    </Box>
  );
};
