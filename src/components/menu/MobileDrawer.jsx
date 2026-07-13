import { Drawer } from "@mui/material";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import { SideMenu } from "./SideMenu";

export const MobileDrawer = ({ opened, onClose }) => {
  const { xxSmallScreen, smallScreen } = useCommonMediaQueries();

  const bottomMenu = (smallScreen || xxSmallScreen)
    ? "130px"
    : "100px";

  return (
    <Drawer
      anchor="right"
      onClose={() => onClose(false)}
      sx={{
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 270,
          boxSizing: "border-box",
          height: `calc(100dvh - 74px - ${bottomMenu})`,
          top: "74px",
          bottom: bottomMenu,
          backgroundColor: "transparent",
          border: "none",
          boxShadow: "none",
          outline: "none",
          "&::-webkit-scrollbar": {
            display: "none",
          },
          overflow: 'hidden'
        },
      }}
      open={opened}
    >
      <SideMenu />
    </Drawer>
  );
};

export default MobileDrawer;
