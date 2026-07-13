import React, { useState, useEffect } from "react";
import { Button, Stack, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Layout } from "../../components/Layout";
import LogoutIcon from "@mui/icons-material/Logout";
import { PATHS } from "../../features/navigation/paths";
import { PageSizeSwitcher } from "../../components/common/pageSizeSwitcher/PageSizeSwitcher";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import { LogOutDialog } from "../../components/LogoutDialog";
import { useLanguage } from "../../features/localisation/useLanguage";
import { useAppDispatch } from "../../utils/store";
import { clearToken, clearUser } from "../../features/user/userSlice"

export const PersonalAreaPage = () => {
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { smallScreen } = useCommonMediaQueries();
  const dispatch = useAppDispatch();

  const {
    languagePack: {
      pack: {
        common,
        argentina: { dashboard: { loggedInUserMenu } },
      },
    },
  } = useLanguage();

  useEffect(() => {
    const session = localStorage.getItem("session");
    if (!session) {
      dispatch(clearToken());
      dispatch(clearUser());
    }
  }, []);

  // Determine which tab is currently selected based on the URL path
  const selected =
    {
      [PATHS.userInfo]: PATHS.userInfo,
      [PATHS.gameHistory]: PATHS.gameHistory,
      [PATHS.transactions]: PATHS.transactions,
    }[location.pathname.split("/")[2] || PATHS.userInfo];

  return (
    <Layout carouselDisabled>
      <Stack direction="column" spacing={3}>
        <Typography variant="h4">{common.userProfile}</Typography>

        {/* Top navigation buttons */}
        <Stack direction="row" justifyContent="space-between" height="56px">
          <ToggleButtonGroup
            value={selected}
            exclusive
            onChange={(_, path) => navigate(path)}
          >
            {[
              [loggedInUserMenu.userInfo, PATHS.userInfo],
              [loggedInUserMenu.userGameHistory, PATHS.gameHistory],
              [loggedInUserMenu.userTransactions, PATHS.transactions],
            ].map(([title, path]) => (
              <ToggleButton
                value={path}
                selected={selected === path}
                sx={smallScreen ? { fontSize: "12px" } : {}}
                key={title}
              >
                {title}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>

          {/* Right-side actions */}
          {!smallScreen && (
            <>
              {selected === PATHS.userInfo ? (
                <Button
                  variant="contained"
                  startIcon={<LogoutIcon />}
                  sx={{
                    background: (theme) => theme.palette.background.paper,
                    color: "white",
                    border: "1px solid #E4E9F81A",
                  }}
                  onClick={() => setShowLogoutDialog(true)}
                >
                  {loggedInUserMenu.userLogOut}
                </Button>
              ) : (
                <PageSizeSwitcher />
              )}
            </>
          )}
        </Stack>

        {/* Logout confirmation dialog */}
        {showLogoutDialog && (
          <LogOutDialog close={() => setShowLogoutDialog(false)} />
        )}

        {/* Nested routes will render here */}
        <Outlet context={{ logOut: () => setShowLogoutDialog(true) }} />
      </Stack>
    </Layout>
  );
};
