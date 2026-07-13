import React from "react";
import { useUser } from "./../../features/user/useUser";
import { GameHistory } from "./../../components/gameHistory/GameHistory";
import { Stack } from "@mui/material";
import { Paginator } from "./../../components/common/paginator/Paginator";
import { useGamesHistory } from "./../../features/gameHistory/useGamesHistory";
import { PageSizeSwitcher } from "./../../components/common/pageSizeSwitcher/PageSizeSwitcher";
import { useCommonMediaQueries } from "./../../features/common_funcs/useCommonMediaQueries";

export const GamesHistoryPage = () => {
  const { user, token } = useUser(); // Get current user and token
  const { totalPages, currentPage, gameHistory } = useGamesHistory(); // Game history data
  const { smallScreen } = useCommonMediaQueries(); // Responsive check

  // If user is not logged in, don't render anything
  if (!(user && token)) return null;

  return (
    <Stack alignItems="flex-end" gap={5}>
      <GameHistory />

      {/* Only show paginator and page size switcher if there are history items */}
      {!!gameHistory?.length && (
        <>
          {smallScreen && <PageSizeSwitcher />}
          <Paginator totalPages={totalPages} currentPage={currentPage} />
        </>
      )}
    </Stack>
  );
};
