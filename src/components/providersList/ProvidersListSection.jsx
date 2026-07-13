import Stack from "@mui/material/Stack";
import { useEffect, useRef } from "react";
import { ProviderCard } from "./ProviderCard";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import { useGames } from "../../features/games/useGames";
import { getCurrentDomain } from "../../utils/config";
import { SectionDivider } from "../sectionDivider/SectionDivider";

export const ProvidersListSection = ({categories, contextData, title, icon }) => {
  const { groupedGames } = useGames();
  const domain = getCurrentDomain();
  const stackRef = useRef(null);
  const velocityRef = useRef(0);
  const animationFrameRef = useRef(null);
  useEffect(() => {
    const handleWheel = (event) => {
      if (stackRef.current) {
        event.preventDefault();
        velocityRef.current += event.deltaY * 0.2; // Increase scroll speed
        if (animationFrameRef.current === null) {
          requestAnimationFrame(step);
        }
      }
    };

    const step = () => {
      if (stackRef.current) {
        stackRef.current.scrollLeft += velocityRef.current;
        velocityRef.current *= 0.95; // Decay velocity

        if (Math.abs(velocityRef.current) > 0.5) {
          animationFrameRef.current = requestAnimationFrame(step);
        } else {
          animationFrameRef.current = null;
        }
      }
    };

    const stackElement = stackRef.current;
    if (stackElement) {
      stackElement.addEventListener("wheel", handleWheel);
    }

    return () => {
      if (stackElement) {
        stackElement.removeEventListener("wheel", handleWheel);
      }
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <Box>
      <SectionDivider
        icon={icon}
        title={title}
        showLeftRightButtons={false}
      />

      <Stack
        ref={stackRef}
        py="5px"
        direction="row"
        sx={{
          overflowX: "auto",
          scrollbarWidth: "thin",
          scrollbarColor: "#15181D #15181D60",
          userSelect: "none",
          mt: 2,
        }}
        gap="10px"
      >
        {categories &&
          categories.map((game, index) => {
            let imageDataSrc = contextData.cdnUrl + game.image_local;
            return (
              <Link 
                key={`${index}-group-${game.name}`}
                to={`/games?providerName=${game.name}`}
              >
                <ProviderCard
                  onClick={() => { }}
                  providerLogo={imageDataSrc}
                  providerName={game.name}
                />
              </Link>
            );
          })}

      </Stack>
    </Box>
  );
};
