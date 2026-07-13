import React, { useState, useRef, useEffect, useContext } from "react";
import { useGameSearch, minSearchTextLength } from "./useGameSearch";
import { FloatingContainer } from "./FloatingContainer";
import { Divider, Stack, Typography } from "@mui/material";
import { useClickOutside } from "./useClickOutside";
import CustomTextField from "./CustomTextField";
import { AppContext } from "../../AppContext";
import { useLanguage } from "../../features/localisation/useLanguage";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import { GameCard } from "../GameCard";
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';

export const Searchbar = (pageName) => {
  const {
    languagePack: {
      pack: { searchGameForm: lang },
    },
  } = useLanguage();

  const { smallScreen } = useCommonMediaQueries();

  const {
    searchText,
    foundGames,
    handleSearchTextChanged,
    setSearchText,
  } = useGameSearch(pageName);

  const inputRef = useRef(null);
  const [isResultsOpen, setIsResultsOpen] = useState(false);
  const { contextData } = useContext(AppContext);

  const combinedRef = useRef(null);

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Open results when search text is long enough
  useEffect(() => {
    setIsResultsOpen(searchText.trim().length >= minSearchTextLength);
  }, [searchText]);

  // Close FloatingContainer on click outside
  useClickOutside(combinedRef, () => {
    setIsResultsOpen(false);
    setSearchText("");
  });

  return (
    <div ref={combinedRef}>
      <CustomTextField
        value={searchText}
        onChange={handleSearchTextChanged}
        label={lang.searchGame}
        smallScreen={smallScreen}
        textColor="#FFFFFF"
        placeholderColor="rgba(174, 194, 255, 0.3)"
        inputRef={inputRef}
      />

      <FloatingContainer
        anchorEl={inputRef.current}
        open={isResultsOpen}
        foundGamesCount={foundGames.length}
        foundGames={foundGames}
        searchText={searchText}
      >
        <Stack gap={1}>
          {foundGames.length > 0 ? (
            foundGames.map((game, index) =>{
              let imageDataSrc = game.image_url;
              if (game.image_local !== null) {
                imageDataSrc = contextData.cdnUrl + game.image_local;
              }
              return (
                <React.Fragment key={game.id}>
                <Stack direction="row" alignItems="center" gap={3}>
                    <GameCard
                      searchBarMode width="80px"
                      key={`${game.id}-${index}`}
                      gameID={game.id}
                      gameName={game.name}
                      game={game}
                      gamePic={imageDataSrc}
                    />
                  <Stack>
                    <Typography variant="body1" sx={{ cursor: "pointer" }} fontWeight="bold">
                      {game.name}
                    </Typography>
                    {/* <Typography variant="body2" sx={{ color: "#AEC2FF4D" }}>
                      {game.provider_name}
                    </Typography> */}
                  </Stack>
                </Stack>
                {index < foundGames.length - 1 && <Divider />}
              </React.Fragment>
              );
            } )
          ) : (
            <Stack direction="column" alignItems="center" gap={1}>
              <SentimentVeryDissatisfiedIcon />
              <Typography
                variant="body2"
                sx={{ color: "rgb(228, 233, 248)", textAlign: "center" }}
                fontWeight="bold"
              >
                {lang.notFound}
              </Typography>
            </Stack>
          )}
        </Stack>
      </FloatingContainer>
    </div>
  );
};
