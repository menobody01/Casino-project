import { Stack } from "@mui/material";
import { useEffect, useRef, useContext, useCallback, useState } from "react";
import { useGames } from "../../../features/games/useGames";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../../features/localisation/useLanguage";
import { getCurrentDomain } from "../../../utils/config";
import { ShortGamesList } from "../ShortGamesList";
import { useCommonMediaQueries } from "../../../features/common_funcs/useCommonMediaQueries";
import { SectionDivider } from "../../sectionDivider/SectionDivider";
import { FullGamesList } from "../FullGamesList";
import { AppContext } from "../../../AppContext";
import { callApi } from "../../../utils/Utils";

export const Games = ({ groupedGames, pageName, contextData, onProviderNameChanged = () => {} }) => {
  const {
    languagePack: {
      pack: {
        argentina: { common: lang },
      },
    },
  } = useLanguage();

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const providerName = searchParams.get("providerName") ?? undefined;

  const { xxSmallScreen } = useCommonMediaQueries();
  const [pageByGroup, setPageByGroup] = useState({});
  const [pageSize, setPageSize] = useState(8);

  useEffect(() => {
    const updatePageSize = () => {
      const width = window.innerWidth;
      if (width < 768) setPageSize(5);
      else setPageSize(8);
    };

    updatePageSize(); // set on mount
    window.addEventListener("resize", updatePageSize);
    return () => window.removeEventListener("resize", updatePageSize);
  }, []);

  const onLeftButtonClick = (groupId) => {
    setPageByGroup(prev => ({
      ...prev,
      [groupId]: Math.max((prev[groupId] || 0) - 1, 0)
    }));
  };

  const onRightButtonClick = (groupId, totalGames) => {
    const maxPage = Math.ceil(totalGames / pageSize) - 1;
    setPageByGroup(prev => ({
      ...prev,
      [groupId]: Math.min((prev[groupId] || 0) + 1, maxPage)
    }));
  };  

  return (
    <Stack gap={xxSmallScreen ? 3 : 4}>
      {providerName === undefined && groupedGames !== null && groupedGames.map((group, index) => {
        if(group.top_content.length < 1) return;
        const currentPage = pageByGroup[group.id] || 0;
        const start = currentPage * pageSize;
        const end = start + pageSize;
        const gamesToShow = group.top_content.slice(start, end);

        return (
          <Stack key={`${group.id}-${index}`}>
            <SectionDivider
              title={group.name ?? "..."}
              icon={contextData.cdnUrl + group.image_local}
              link={`${"/games"}?providerName=${group.name}&pageName=${pageName}`}
              customButtonName={lang.seeAllBTN}
              onLeftButtonClick={() => onLeftButtonClick(group.id)}
              onRightButtonClick={() => onRightButtonClick(group.id, group.top_content.length)}
              showLeftRightButtons={true}
            />
            <ShortGamesList games={gamesToShow} />
          </Stack>
        );
      })}
{/* 
      {providerName !== undefined && filteredGroupedGames !== null && filteredGroupedGames.length === 1 && (
        <Stack>
          <SectionDivider
            showLeftRightButtons={false}
            link={currentPath}
            title={filteredGroupedGames[0].provider.title ?? "..."}
            icon={`${domain}/cdn/provider_img/mini_sqr/${filteredGroupedGames[0].provider.provider_name}.png`}
            customButtonName={lang.returnBackBTN}
          />
        </Stack>
      )} *

      * {providerName !== undefined &&
        filteredGroupedGames !== null &&
        filteredGroupedGames.length === 1 && (
          <FullGamesList games={filteredGroupedGames[0].games} />
        )} */}
    </Stack>
  );
};
