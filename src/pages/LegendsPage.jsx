import { Layout } from "../components/Layout";
import { CarouselSlide } from "../components/carousel/CarouselSlide";
import HallOfFrame from "../assets/media/hall_of_frame.png";
import { TopWins } from "../components/topWins/TopWins";
import { Stack } from "@mui/material";
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";

export const LegendsPage = () => {
  const { mediumScreen } = useCommonMediaQueries();

  return (
    <Layout pageName="Hall of Fame" carouselDisabled>
      <Stack gap={mediumScreen ? 2 : 4}>
        <CarouselSlide bgImage={HallOfFrame} />
        {/* <TopWins legends showDivider={false} /> */}
      </Stack>
    </Layout>
  );
};
