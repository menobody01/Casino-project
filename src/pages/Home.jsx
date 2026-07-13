import { useEffect} from "react";
import { Stack } from "@mui/material";
import { useLanguage } from "../features/localisation/useLanguage";
import { useAppDispatch } from "../utils/store";
import { GamesSection } from "../components/games/gamesSection/GamesSection";
import { TopGamesSection } from "../components/games/TopGamesSection";
import { GameCategories } from "../components/gameCategories/GameCategories";
import { Layout } from "../components/Layout";
//import { TopWins } from "../../components/topWins/TopWins";
import { PATHS } from "../features/navigation/paths";
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";
import { ProvidersListSection } from "../components/providersList/ProvidersListSection";
import ForcedPasswordChange from "../components/ForcedPasswordChange";
import { useUser } from "../features/user/useUser";
import CarouselRemote from "../components/carousel/CarouselRemote";
import { clearToken, clearUser } from "../features/user/userSlice"
import CasinoIcon from "../components/svg/CasinoIcon";
import LiveCasinoIcon from "../components/svg/LiveCasinoIcon";
import TopProvidersIcon from "../components/svg/TopProvidersIcon";
import CrashGamesIcon from "../components/svg/CrashGamesIcon";

const HomePage = ({topGames, topLiveCasino, topCrashGames, categories, contextData, address, pageName}) => {
  const dispatch = useAppDispatch();
  const { xxSmallScreen } = useCommonMediaQueries();
  const {
    languagePack: {
      pack: {
        argentina: { common: lang },
      },
    },
  } = useLanguage();
  const { user } = useUser();

  useEffect(() => {
    const session = localStorage.getItem("session");
    if (!session) {
      dispatch(clearToken());
      dispatch(clearUser());
    }
  }, []);

  if (user !== null && user.status === "PASSWORD_RESET_REQUIRED") {
    return <ForcedPasswordChange />;
  }

  return (
    <Layout pageName={pageName} address={address}>
      <Stack gap={xxSmallScreen ? 3 : 4}>

        <CarouselRemote collectionName={"Carousel"} />
        <GameCategories />

        <TopGamesSection
          topGames={topGames}
          contextData={contextData}
          icon={<CasinoIcon fontSize="large" fill="#B431AD" />}
          title={lang.topGames}
        />
        <GamesSection
          topLiveCasino={topLiveCasino}
          contextData={contextData}
          icon={<LiveCasinoIcon fontSize="large" fill="#B431AD" />}
          title={lang.topLiveCasino}
          link={PATHS.liveCasino}
        />
        
        <ProvidersListSection
          categories={categories}
          contextData={contextData}
          icon={<TopProvidersIcon fontSize="large" fill="#B431AD" />}
          title={lang.topProviders}
        />
        
        <GamesSection
          topLiveCasino={topCrashGames}
          contextData={contextData}
          icon={<CrashGamesIcon fontSize="large" fill="#B431AD" />}
          title={lang.topCrashGames}
          link={PATHS.crash}
          gameType={"crash"}
        />

       {/* <GamesSection
          icon={<TableGamesIcon fontSize="large" fill="#B431AD" />}
          title={lang.topTableGames}
          link={PATHS.tableGames}
          gameType={"table_games"}
        />

        <TopWins /> */}
      </Stack>
    </Layout>
  );
};

export default HomePage;
