import { useContext } from "react";
import { Stack } from "@mui/material";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import { useScalingWidth } from "./hooks/useAutoSize";
import { GameCard } from "../GameCard";
import { AppContext } from "./../../AppContext";


export const ShortGamesList = ({ games }) => {
  const { smallScreen } = useCommonMediaQueries();
  const { contextData } = useContext(AppContext);
  const width = useScalingWidth();
  return (
    <Stack
      py="5px"
      direction="row"
      sx={{
        overflowX: "auto",
        scrollbarWidth: "thin",
        scrollbarColor: "#15181D #15181D60",
        userSelect: "none",
        marginTop: "24px",
      }}
      gap={smallScreen ? "10px" : "1vw"}
      justifyContent={
        smallScreen || games.length < 9 ? "start" : "space-between"
      }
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
    </Stack>
  );
};

