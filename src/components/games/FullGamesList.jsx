import { Box, Stack } from "@mui/material";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import { useScalingWidth } from "./hooks/useAutoSize";
import { GameCard } from "../GameCard";

export const FullGamesList = ({ games, contextData }) => {
  const { xxSmallScreen, smallScreen } = useCommonMediaQueries();
  const width = useScalingWidth();
  const gap = smallScreen ? 1 : 1.5;

  const itemsPerRow = xxSmallScreen ? 3 : smallScreen ? 4 : 9;
  const remainingItems = itemsPerRow - (games.length % itemsPerRow);

  const emptyBlocks = Array.from({ length: remainingItems }, (_, index) => (
    <Box key={`empty-${index}`} minWidth={width} />
  ));

  return (
    <Stack
      direction="row"
      flexWrap="wrap"
      justifyContent="space-evenly"
      gap={gap}
      sx={{
        marginTop: "24px",
        marginBottom: "24px",
      }}
    >

      {games.map((game, index) => {   
        let imageDataSrc = game.image_url;
        if (game.image_local !== null) {
          imageDataSrc = contextData.cdnUrl + game.image_local;
        }
        return(<GameCard
          key={`${game.id}-${index}`}
          gameID={game.id}
          gamePic={imageDataSrc}
          gameName={game.name}
          width={width} />)
      })}

      {emptyBlocks}
    </Stack>
  );
};

