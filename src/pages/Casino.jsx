import { useEffect } from "react";
import { Stack } from "@mui/material";
import { useLanguage } from "../features/localisation/useLanguage";
import { Games } from "../components/games/games/Games";
import TopProvidersIcon from "../components/svg/TopProvidersIcon";
import { Layout } from "../components/Layout";
import { clearToken, clearUser } from "../features/user/userSlice"
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";
import { ProvidersListSection } from "../components/providersList/ProvidersListSection";
import { useAppDispatch } from "../utils/store";

export const Casino = ({ groupedGames, categories, contextData, pageName }) => {
  const {
    languagePack: {
      pack: {
        argentina: { common: lang },
      },
    },
  } = useLanguage();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const session = localStorage.getItem("session");
    if(!session){
      dispatch(clearToken());
      dispatch(clearUser());
    }    
  }, []);

  const { xxSmallScreen } = useCommonMediaQueries();
  return (
    <Layout pageName={pageName} carouselDisabled>
      <Stack gap={xxSmallScreen ? 3 : 4}>
        <Games groupedGames={groupedGames} pageName={pageName} contextData={contextData} />

        <ProvidersListSection
          categories={categories}
          contextData={contextData}
          icon={<TopProvidersIcon fontSize="large" fill="#B431AD" />}
          title={lang.topProviders}
        />

        {/* <TopWins /> */}
      </Stack>
    </Layout>
  );
};

export default Casino;