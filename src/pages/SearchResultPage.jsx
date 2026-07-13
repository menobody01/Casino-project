import { Box, Stack, Typography } from "@mui/material";
import { useLanguage } from "../features/localisation/useLanguage";
import TopProvidersIcon from "../components/svg/TopProvidersIcon";
import { Layout } from "../components/Layout";
import { TopWins } from "../components/topWins/TopWins";
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";
import { useLocation, useNavigate } from "react-router-dom";
import { GameCard } from "../components/GameCard";
import DirectionalIconButton from "../components/DirectionalIconButton";
import { ProvidersListSection } from "../components/providersList/ProvidersListSection";
import { useState, useEffect, useContext } from "react";
import { AppContext } from "../AppContext";

export const SearchResultPage = (categories) => {
  const { smallScreen, xxSmallScreen } = useCommonMediaQueries();
  const [ searchGames, setSearchGames ] = useState([]);
  const location = useLocation();
  const { games, searchText, from } = location.state || { games: [], searchText: "", from: "/" };
  const navigate = useNavigate();
  const { contextData } = useContext(AppContext);

  useEffect(() => {
    setSearchGames(prev => [...prev, ...games]);
  }, [searchText, games]);

  const itemsPerRow = xxSmallScreen ? 3 : smallScreen ? 4 : 9;
  const remainingItems = games.length ? itemsPerRow - (games.length % itemsPerRow) : 0;
  const width = smallScreen ? "100px" : "180px";
  const emptyBlocks = Array.from({ length: remainingItems }, (_, index) => (
    <Box key={`empty-${index}`} minWidth={width} />
  ));

  const {
    languagePack: {
      pack: {
        argentina: { common: lang },
        searchGameForm,
      },
    },
  } = useLanguage();

  return (
    <Layout pageName={"Home"} carouselDisabled>
      <Stack direction="row" alignItems="center" gap={2}>
        <DirectionalIconButton direction="left" onClick={() => navigate(from, { replace: true })} />
        <Typography>
          "{searchText}" &nbsp; {searchGameForm.searchResults}
        </Typography>
      </Stack>

      <Stack gap={xxSmallScreen ? 1 : 2}>
        <Stack
          direction="row"
          flexWrap="wrap"
          justifyContent="space-evenly"
          gap={xxSmallScreen ? 1 : 2}
          sx={{ marginTop: "24px", marginBottom: "24px" }}
        >
          {searchGames.map((game, index) =>{
            let imageDataSrc = game.image_url;
            if (game.image_local !== null) {
              imageDataSrc = contextData.cdnUrl + game.image_local;
            }
            return (
              <GameCard
                key={`${game.id}-${index}`}
                gameID={game.id}
                gamePic={imageDataSrc}
                gameName={game.name}
                width={width}
              />
            );
          } )}
          {emptyBlocks}
        </Stack>

        <ProvidersListSection
          categories={categories.categories}
          contextData={contextData}
          icon={<TopProvidersIcon fontSize="large" fill="#B431AD" />}
          title={lang.topProviders}
        />

        {/* <TopWins /> */}
      </Stack>
    </Layout>
  );
};
