import React from "react";
import { Box, Typography, alpha } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { Link } from "react-router-dom";
import { PATHS } from "../features/navigation/paths";
import { getMediaCDN } from "../utils/config";
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";
import { useLanguage } from "../features/localisation/useLanguage";
import { useSnackbar } from "notistack";
import { useGames } from "../features/games/useGames";

export const GameCard = ({
  width,
  gamePic,
  gameID,
  gameName,
  searchBarMode = false,
  disableLink = true,
}) => {
  const { smallScreen, xxSmallScreen } = useCommonMediaQueries();
  const {
    languagePack: {
      pack: {
        argentina: { common: lang },
      },
    },
  } = useLanguage();

  const { enqueueSnackbar } = useSnackbar();
  const { isGameSessionLoading, startGameSession } = useGames();

  const title = gameName || "Untitled Game";
  const picUrl = gamePic || getMediaCDN("default-game.png");

  const handleGameClick = () => {
    if (isGameSessionLoading) {
      enqueueSnackbar("Login required", { variant: "warning" });
      return;
    }
    startGameSession(gameID);
  };

  const gameLink = disableLink? `${PATHS.launchGame}?internalId=${gameID}` : undefined;
  const onClick = disableLink ? handleGameClick : undefined;

  return (
    <Box
      {...(gameLink ? { component: Link, to: gameLink } : {})}
      onClick={onClick}
      aria-label={`Play ${title}`}
      role={disableLink ? "button" : "link"}
      width={width}
      minWidth={width}
      sx={(theme) => ({
        cursor: "pointer",
        backgroundColor: theme.palette.background.paper,
        position: "relative",
        borderRadius: "20px",
        aspectRatio: "1/1.3",
        overflow: "hidden",
        "&:hover .overlay": {
          opacity: 1,
          visibility: "visible",
        },
      })}
    >
      {/* Background Image */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${picUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Overlay */}
      <Box
        borderRadius="inherit"
        className="overlay"
        position="absolute"
        top={0}
        left={0}
        width="100%"
        height="100%"
        display="flex"
        alignItems="center"
        justifyContent="center"
        sx={{
          backdropFilter: "blur(6px)",
          backgroundColor: alpha("#000", 0.3),
          opacity: 0,
          visibility: "hidden",
          transition: "opacity 0.3s ease, visibility 0.3s ease",
          pb: "10%",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Play Button */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          borderRadius="15px"
          sx={{
            p: xxSmallScreen || smallScreen || searchBarMode ? 0 : 1,
            backgroundImage: "linear-gradient(180deg, #B431AD, #D43DCC 100%)",
            gap: xxSmallScreen || smallScreen || searchBarMode ? 0 : 0.5,
            position: "relative",
            overflow: "hidden",
            width: xxSmallScreen || smallScreen || searchBarMode ? "40px" : "auto",
            height: xxSmallScreen || smallScreen || searchBarMode ? "40px" : "auto",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              border: "2px solid",
              borderColor: alpha("#D43DCC", 0.6),
              borderRadius: "15px",
              pointerEvents: "none",
            },
          }}
        >
          <PlayArrowIcon sx={{ color: "rgb(228, 233, 248)" }} />
          {!searchBarMode && !smallScreen && !xxSmallScreen && (
            <Typography
              sx={{
                color: "rgb(228, 233, 248)",
                fontWeight: 600,
              }}
            >
              {lang.playGame}
            </Typography>
          )}
        </Box>

        {/* Game Title */}
        {!searchBarMode && (
          <Typography
            sx={{
              position: "absolute",
              bottom: "10%",
              left: 0,
              right: 0,
              textAlign: "center",
              color: "white",
              fontWeight: 500,
            }}
          >
            {title}
          </Typography>
        )}
      </Box>
    </Box>
  );
};
