import { Stack, Typography, useTheme } from "@mui/material";
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";
import appEnv from "../utils/appEnv";

export const MediaqueryIndicator = ({ position = "top-right" }) => {
  const theme = useTheme();
  const { xs, sm, md, lg, xl } = useCommonMediaQueries();
  const localTesting = appEnv.environment === "live";

  const backgroundColor = xs
    ? "#e8052f"
    : sm
    ? "#fd6900"
    : md
    ? "#ffc400"
    : lg
    ? "#96da21"
    : xl
    ? "#00d9ff"
    : "#3a55de";

  const textColor = theme.palette.getContrastText(backgroundColor);

  const maxZIndex = Math.max(
    theme.zIndex.appBar,
    theme.zIndex.drawer,
    theme.zIndex.modal,
    theme.zIndex.tooltip
  );

  
 
};
