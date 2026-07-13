import { Box, Stack } from "@mui/material";
import { useState } from "react";
import { useScalingWidth } from "../hooks/useAutoSize";
import { GameCard } from "../../GameCard";
import { SectionDivider } from "../../sectionDivider/SectionDivider";

export const GamesSection = ({ topLiveCasino, contextData, title, icon, link }) => {
  const gap = 1.6;
  const gameCardWidth = useScalingWidth();
  const pageSize = 8; // number of items per page

  const [page, setPage] = useState(0);

  const maxPage = Math.ceil(topLiveCasino.length / pageSize) - 1;

  const onLeftButtonClick = () => {
    setPage((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const onRightButtonClick = () => {
    setPage((prev) => (prev < maxPage ? prev + 1 : prev));
  };

  // slice games for current page
  const start = page * pageSize;
  const end = start + pageSize;
  const gamesToShow = topLiveCasino.slice(start, end);

  return (
    <Stack gap={2}>
      <SectionDivider
        icon={icon}
        title={title}
        link={link}
        showLeftRightButtons={true}
        onLeftButtonClick={onLeftButtonClick}
        onRightButtonClick={onRightButtonClick}
      />

      <Box overflow={"auto"} display={"flex"} gap={gap}>
        {gamesToShow.map((game, index) => {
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
              width={gameCardWidth}
            />
          );
        })}
      </Box>
    </Stack>
  );
};
