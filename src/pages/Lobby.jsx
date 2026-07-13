import { useEffect } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { TopGamesSection } from "../components/games/TopGamesSection";
import { useLanguage } from "../features/localisation/useLanguage";
import CasinoIcon from "../components/svg/CasinoIcon";
import TopProvidersIcon from "../components/svg/TopProvidersIcon";
import { Layout } from "../components/Layout";
import { Link } from "react-router-dom";
import { PATHS } from "../features/navigation/paths";
import casinoBg from "/src/assets/category-card-background/casino.svg";
import liveCasinoBg from "/src/assets/category-card-background/live_casino.svg";
import crashBg from "/src/assets/category-card-background/crash.svg";
import sportsBg from "/src/assets/category-card-background/sports.svg";
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";
import { TopWins } from "../components/topWins/TopWins";
import { ProvidersListSection } from "../components/providersList/ProvidersListSection";
import { useAppDispatch } from "../utils/store";
import { clearToken, clearUser } from "../features/user/userSlice"

export const LobbyPage = ({topGames, categories, contextData, pageName}) => {
  const { mediumScreen, smallScreen, xxSmallScreen } = useCommonMediaQueries();
  const {
    languagePack: {
      pack: {
        argentina: {
          common: lang,
          dashboard: { sideMenu },
        },
      },
    },
  } = useLanguage();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const session = localStorage.getItem("session");
    if (!session) {
      dispatch(clearToken());
      dispatch(clearUser());
    }
  }, []);

  const cards = [
    { id: 0, title: sideMenu.casino, path: PATHS.casino, bg: casinoBg },
    { id: 1, title: sideMenu.liveCasino, path: PATHS.liveCasino, bg: liveCasinoBg },
    { id: 2, title: sideMenu.crashGames, path: PATHS.crash, bg: crashBg },
    { id: 3, title: sideMenu.sport, path: PATHS.sport, bg: sportsBg },
  ];

  return (
    <Layout pageName="Lobby" carouselDisabled>
      <Stack direction="column" gap={xxSmallScreen ? 3 : 4}>
        <Stack direction={xxSmallScreen ? "column" : "row"} spacing={2} overflow="auto">
          {cards.map((card) => (
            <Link to={card.path} style={{ textDecoration: "none" }} key={card.id}>
              <Box
                width={
                  xxSmallScreen
                    ? "100%"
                    : smallScreen
                    ? "292px"
                    : mediumScreen
                    ? "320px"
                    : "360px"
                }
                padding={"24px 34px 94px 14px"}
                sx={{
                  backgroundImage: `url(${card.bg}), linear-gradient(180deg, #141931 0%, #1C223F 100%)`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "cover",
                }}
                borderRadius="10px"
                boxShadow="inset 0 0 0 4px #E4E9F80D"
              >
                <Typography
                  sx={{
                    backgroundImage:
                      "linear-gradient(180deg, #E4E9F8 6.9%, #8B98BE 98.28%)",
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                  }}
                  fontWeight="bold"
                  variant="h5"
                >
                  {card.title}
                </Typography>
              </Box>
            </Link>
          ))}
        </Stack>

        <TopGamesSection
          topGames={topGames}
          contextData={contextData}
          icon={<CasinoIcon fontSize="large" fill="#B431AD" />}
          title={lang.topGames}
        />

        <ProvidersListSection
          categories={categories}
          contextData={contextData}
          icon={<TopProvidersIcon fontSize="large" fill="#B431AD" />}
          title={lang.topProviders}
        />

        <TopWins />
      </Stack>
    </Layout>
  );
};

export default LobbyPage;
