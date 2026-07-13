import React, { useEffect } from "react";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import { GameHistoryTable } from "./GameHistoryTable";
import { useGamesHistoryWatcher } from "../../features/gameHistory/useGamesHistoryWatcher";
import { useAppDispatch } from "../../utils/store";
import { clearGameHistory } from "../../features/gameHistory/gameHistorySlice";
import { GameHistoryCards } from "./GameHistoryCards";

export const GameHistory = () => {
  const { xxSmallScreen } = useCommonMediaQueries();
  const dispatch = useAppDispatch();

  // Hook to start watching the user's game history (e.g., fetching updates)
  useGamesHistoryWatcher();

  // Clear game history data when component unmounts
  useEffect(() => {
    return () => {
      dispatch(clearGameHistory());
    };
  }, [dispatch]);

  // Render mobile-friendly cards view if the screen is very small
  if (xxSmallScreen) return <GameHistoryCards />;

  // Otherwise, render the table view
  return <GameHistoryTable />;
};
