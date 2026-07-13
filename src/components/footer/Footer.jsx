import { DesktopFooter } from "./DesktopFooter";
import { MobileFooter } from "./MobileFooter";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import { Box } from "@mui/material";

export const Footer = (props) => {
  const { smallScreen } = useCommonMediaQueries();

  return (
    <Box pb={7}>
      {smallScreen ? <MobileFooter {...props} /> : <DesktopFooter {...props} />}
    </Box>
  );
};
