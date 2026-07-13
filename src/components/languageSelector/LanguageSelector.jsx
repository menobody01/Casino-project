import React from "react";
import { Box, FormControl, MenuItem, Select } from "@mui/material";

import EnIcon from "../../assets/img/english.png";
import EsIcon from "../../assets/img/spanish.png";
import PtIcon from "../../assets/img/portuguese.png";
import { Flag } from "./Flag";
import { useLanguage } from "../../features/localisation/useLanguage";
import { Lang } from "../../features/localisation/useLanguageInterface";

export const LanguageSelector = ({ fullWidth, shortMode = true }) => {
  const {
    switchLanguage,
    languagePack,
  } = useLanguage();

  const handleLanguageChange = (event) => {
    switchLanguage(event.target.value);
  };

  // Ensure value always matches MenuItem value
  const currentLang = (languagePack.langShort || languagePack.lang || "en").toLowerCase();
  return (
    <FormControl
      fullWidth={fullWidth}
      size="small"
      variant="outlined"
      sx={{
        boxSizing: "border-box",
        border: "1px solid rgba(228, 233, 248, 0.1)",
        borderRadius: "10px",
        background: "linear-gradient(180deg, rgb(28, 34, 63), rgb(40, 47, 79))",
        height: "44px",
        width: "150px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "0",
        "& .MuiOutlinedInput-root": { padding: 0, display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" },
        "& .MuiSelect-select": { display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "0 0 0 8px", flexGrow: 1 },
        "& .MuiOutlinedInput-notchedOutline": { border: "none" },
        "& .MuiSelect-icon": { marginLeft: "auto", paddingRight: "8px" },
      }}
    >
      <Select
        labelId="language-selector-label"
        id="language-selector"
        value={currentLang}
        onChange={handleLanguageChange}
        displayEmpty
        MenuProps={{
          PaperProps: {
            sx: {
              borderRadius: "12px",
              "& .MuiMenuItem-root": {
                color: "grey.400",
              },
            },
          },
          sx: {
            zIndex: 99999
          }
        }}
      >
        <MenuItem value={Lang.EN}>
          <Box display={"flex"} alignItems="center">
            <Flag imageUrl={EnIcon} />
            <Box component="span" sx={{ marginLeft: "4px", color: "rgb(228, 233, 248)" }}> {/* Set text color */}
              {!shortMode && "ENG"}
            </Box>
          </Box>
        </MenuItem>
        <MenuItem value={Lang.ES}>
          <Box display={"flex"} alignItems="center">
            <Flag imageUrl={EsIcon} />
            <Box component="span" sx={{ marginLeft: "4px", color: "rgb(228, 233, 248)" }}> {/* Set text color */}
              {!shortMode && "ESP"}
            </Box>
          </Box>
        </MenuItem>
        <MenuItem value={Lang.PT}>
          <Box display={"flex"} alignItems="center">
            <Flag imageUrl={PtIcon} />
            <Box component="span" sx={{ marginLeft: "4px", color: "rgb(228, 233, 248)" }}> {/* Set text color */}
              {!shortMode && "POR"}
            </Box>
          </Box>
        </MenuItem>
      </Select>
    </FormControl>
  );
};
