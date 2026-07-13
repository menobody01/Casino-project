import { Box, Button, Divider, Stack } from "@mui/material";
import {useCommonMediaQueries} from "../../features/common_funcs/useCommonMediaQueries";
import {MenuItem} from "./MenuItem";
import { useLanguage } from "../../features/localisation/useLanguage";
import { LanguageSelector } from "../languageSelector/LanguageSelector";
import { useAppDispatch } from "../../utils/store";
import { useUser } from "../../features/user/useUser";
import useDailyTasks from "../../features/daily-tasks/useDailyTasks";
import { useQuery } from "../../features/common_funcs/useQuery";
import {setDailyRewardsModalOpened} from "../../features/daily-tasks/dailyTasksSlice";
import { PATHS } from "../../features/navigation/paths";

import HomeIcon from "../svg/HomeIcon";
import MessageIcon from "../svg/MessageIcon";
import LobbyIcon from "../svg/LobbyIcon";
import CasinoIcon from "../svg/CasinoIcon";
import SportIcon from "../svg/SportIcon";
import LiveCasinoIcon from "../svg/LiveCasinoIcon";
import CrashGamesIcon from "../svg/CrashGamesIcon";
import TableGamesIcon from "../svg/TableGamesIcon";
import LegendsIcon from "../svg/LegendsIcon";
import BecomeAnAgentIcon from "../svg/BecomeAnAgentIcon";

export const SideMenu = () => {

    const { languagePack } = useLanguage();

    const landDashboardMenu = languagePack?.pack?.argentina?.dashboard?.sideMenu || {};
    const dailyRewardsLang = languagePack?.pack?.dashboardMenu?.dailyRewards || "";

    const { currentPath } = useQuery();
    const dispatch = useAppDispatch();
    const { dailyTasks } = useDailyTasks();
    const { token } = useUser();
    const { smallScreen } = useCommonMediaQueries();

    return (
    <Box
      position="sticky"
      top={0}
      left={0}
      bottom={0}
      minWidth="250px"
      width="250px"
      maxWidth="250px"
      sx={{
        boxSizing: "border-box",
        border: "3px solid rgba(228, 233, 248, 0.02)",
        borderRadius: "20px",
        backdropFilter: "blur(30px)",
        background:
          "linear-gradient(-61deg, rgba(28, 34, 63, 0.7) 42%, rgba(40, 47, 79, 0.7) 99%)",
        position: "relative",
        width: "250px",
        minHeight: smallScreen ? undefined : "75vh",
        height: "fit-content",
        maxHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        gap: "10px",
        paddingTop: smallScreen ? undefined : "10px",
        paddingBottom: "60px",
        overflowY: "auto",
        scrollbarWidth: "none", // Firefox
        "&::-webkit-scrollbar": {
          display: "none", // Chrome, Safari, Opera
        },
      }}
    >
      <Stack
        justifyContent="space-between"
        height="100%"
        p={2}
        width="100%"
        position="relative"
      >
        {/* Scrollable Content */}
        <Stack
          gap={1}
          sx={{
            overflowY: "auto",
            flex: 1,
            scrollbarWidth: "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          {/* Menu Items */}
                    <MenuItem
            icon={HomeIcon}
            text={landDashboardMenu.home}
            path={PATHS.home}
            active={currentPath.endsWith(PATHS.home)}
          />
          <MenuItem
            icon={LobbyIcon}
            text={landDashboardMenu.lobby}
            path={PATHS.lobby}
            active={currentPath.endsWith(PATHS.lobby)}
          />
          <MenuItem
            icon={CasinoIcon}
            text={landDashboardMenu.casino}
            path={PATHS.casino}
            active={currentPath.endsWith(PATHS.casino)}
          />
          <MenuItem
            icon={SportIcon}
            text={landDashboardMenu.sport}
            path={PATHS.sport}
            active={currentPath.endsWith(PATHS.sport)}
          />
          <MenuItem
            icon={LiveCasinoIcon}
            text={landDashboardMenu.liveCasino}
            path={PATHS.liveCasino}
            active={currentPath.endsWith(PATHS.liveCasino)}
          />
          <MenuItem
            icon={CrashGamesIcon}
            text={landDashboardMenu.crashGames}
            path={PATHS.crash}
            active={currentPath.endsWith(PATHS.crash)}
          />
          <MenuItem
            icon={TableGamesIcon}
            text={landDashboardMenu.tableGames}
            path={PATHS.tableGames}
            active={currentPath.endsWith(PATHS.tableGames)}
          />
          <MenuItem
            icon={LegendsIcon}
            text={landDashboardMenu.legends}
            path={PATHS.legends}
            active={currentPath.endsWith(PATHS.legends)}
          /> 

          <Divider sx={{backgroundColor: "#918e9eff"}} />

          <MenuItem
            icon={BecomeAnAgentIcon}
            text={landDashboardMenu.becomeAnAgent}
            path={PATHS.becomeAnAgent}
            active={currentPath.endsWith(PATHS.becomeAnAgent)}
          />

          <MenuItem
            text={landDashboardMenu.userInfo}
            path={`${PATHS.dashboard}/${PATHS.userInfo}`}
            active={currentPath.endsWith(PATHS.userInfo)}
          />
          <MenuItem
            text={landDashboardMenu.gameHistory}
            path={`${PATHS.dashboard}/${PATHS.gameHistory}`}
            active={currentPath.endsWith(PATHS.gameHistory)}
          />
          <MenuItem
            text={landDashboardMenu.transactions}
            path={`${PATHS.dashboard}/${PATHS.transactions}`}
            active={currentPath.endsWith(PATHS.transactions)}
          />

          {
            !!token && dailyTasks !== null && dailyTasks.length > 0 && (
              <MenuItem
                text={dailyRewardsLang}
                onClick={() => dispatch(setDailyRewardsModalOpened(true))}
              />
            )
          }

          {/* <MenuItem
            text={landDashboardMenu.termsAndConditions}
            path={PATHS.terms}
            active={currentPath.endsWith(PATHS.terms)}
          /> */}
          <MenuItem
            text={landDashboardMenu.aboutUs}
            path={PATHS.aboutUs}
            active={currentPath.endsWith(PATHS.aboutUs)}
          />
        </Stack>

        
        {/* Footer section */}
        <Box
          sx={{
            position: "absolute",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            bottom: "-50px",
            left: "15px",
            right: "15px",
            padding: "0px",
            zIndex: 1,
          }}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            {/* <Button
              onClick={() => window.Tawk_API?.maximize?.()}
              sx={{
                boxSizing: "border-box",
                border: "1px solid rgba(228, 233, 248, 0.1)",
                borderRadius: "10px",
                background:
                  "linear-gradient(180deg, rgb(28, 34, 63), rgb(40, 47, 79))",
                width: "44px",
                height: "44px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "10px",
                margin: "0px 10px",
                minWidth: "unset",
              }}
            >
              <MessageIcon />
            </Button> */}
            <LanguageSelector fullWidth shortMode={false} /> 
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
};