import { useEffect, useRef, useState } from "react";
import { Box, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import HeaderRectangle from "../assets/media/Header_rect.webp";
import SmallSearchBarIcon from "../assets/media/Button_Small.webp";
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";
import { Balance } from "./userInfo/personalInfo/Balance";
import { ProfilePhoto } from "./userInfo/personalInfo/ProfilePhoto";
import { Support_black } from "./userInfo/personalInfo/Support";
import { Logo } from "./userInfo/Logo";
import { useUser } from "../features/user/useUser";
import { UserName } from "./UserName";
import { VioletButton } from "./VioletButton";
import { useLanguage } from "../features/localisation/useLanguage";
import { Searchbar } from "./searchbar/Searchbar";
import { LoginModal } from "./LoginModal";
import { SupportModal } from "./SupportModal";
import { PATHS } from "../features/navigation/paths";
import Notification from "./notifications/Notification";

// Flag to track first mount for user refresh
let justMounted = true;

export const Header = ({ pageName, onHeightChange, address }) => {
  // Language strings
  const {
    languagePack: {
      pack: { loginForm: loginLang, common },
    },
  } = useLanguage();

  // Ref to the header element for measuring height
  const headerRef = useRef(null);

  // Media query flags for responsive design
  const { xxSmallScreen, mediumScreen, smallScreen, largeScreen } =
    useCommonMediaQueries();

  // State for login modal visibility
  const [loginWindowOpen, setLoginWindowOpen] = useState(false);

  // User info and token
  const { token, user } = useUser();
  // State for expanded search on small screens
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const [supportOpen, setSupportOpen] = useState(false);

  // Refresh user info on first mount if logged in
  useEffect(() => {
    if (justMounted && user && token) {
      justMounted = false;
 //     refreshUserInfo();
    }
//  }, [refreshUserInfo, token, user]);
  }, [ token, user]);

  // Notify parent of header height change
  useEffect(() => {
    if (onHeightChange && headerRef.current) {
      onHeightChange(headerRef.current.offsetHeight);
    }
  }, [onHeightChange]);

  // Calculate responsive spacing for the divider and login button
  const horizontalRight =
    xxSmallScreen || smallScreen
      ? "-10px"
      : mediumScreen
      ? `${44 * 0.62}px`
      : largeScreen
      ? `${44 * 0.78}px`
      : "44px";

  const horizontalLeft = xxSmallScreen
    ? `${30 * 0.29}px`
    : smallScreen
    ? `${30 * 0.5}px`
    : mediumScreen
    ? `${30 * 0.62}px`
    : largeScreen
    ? `${30 * 0.78}px`
    : "30px";

  const buttonFontSize = xxSmallScreen
    ? "11px"
    : smallScreen
    ? "13px"
    : mediumScreen
    ? "14px"
    : largeScreen
    ? "14px"
    : "14px";
    return (
      <>
        {/* Header container */}
        <Stack
          ref={headerRef}
          sx={{
            boxSizing: "border-box",
            borderBottom: "2px solid rgba(228, 233, 248, 0.1)",
            background: "rgb(5, 9, 30)",
            position: "relative",
            py: "10px",
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            px="10px"
          >
            {/* Left side: Logo and search button */}
            <Box display="flex" alignItems="center" gap={5} marginLeft={0}>
              <Link to={PATHS.home}>
                <Logo />
              </Link>
              <Stack direction="row" gap="10px">
                {xxSmallScreen || smallScreen || mediumScreen ? (
                  // Small search icon on small/medium screens
                  <Box
                    component="img"
                    src={SmallSearchBarIcon}
                    alt="Search Button"
                    onClick={() => setIsSearchExpanded((prev) => !prev)}
                    sx={{
                      cursor: "pointer",
                      width: smallScreen ? "30px" : "40px",
                      height: smallScreen ? "30px" : "40px",
                      marginLeft: xxSmallScreen ? -3.5 : smallScreen ? -3 : 0,
                    }}
                  />
                ) : (
                  // Full searchbar on larger screens
                  <Searchbar pageName={pageName} />
                )}
              </Stack>
            </Box>

            {/* Divider (HeaderRectangle) for spacing/visual effect */}
            {!(token && user && (smallScreen || xxSmallScreen)) && (
              <Box
                component="img"
                src={HeaderRectangle}
                alt="Divider"
                sx={{
                  width: "auto",
                  height: "100%",
                  alignSelf: "stretch",
                  boxSizing: "border-box",
                  position: "absolute",
                  right: horizontalRight,
                  top: "0px",
                  zIndex: 0,
                }}
              />
            )}

            <Stack
              direction="row"
              alignItems="center"
              gap={2}
              sx={{ position: "relative", zIndex: 1, right: 20 }}
            >              
            </Stack>

            {/* Right side: User info or login button */}
            {token && user ? (
              smallScreen ? (
                // Compact user info for small screens
                <Stack direction="row" alignItems="center">
                  <Box display="flex" alignItems="center" marginLeft={-3}>
                    {/* <Notification /> */}
                    {/* ⭐ YOUR NEW BUTTON (center-left) */}
                    <Box display="flex" alignItems="center">
                      <IconButton disableRipple onClick={() => setSupportOpen(true)}>
                        <Support_black size={45} />
                      </IconButton>
                    </Box>
                    <Balance
                      balance={user.balance}
                      //currency={xxSmallScreen ? "" : user.user_currency}
                      dark={false}
                      boxFontSize="14px"
                    />
                    <Link to={PATHS.dashboard}>
                      <IconButton disableRipple>
                        <ProfilePhoto size={45} />
                      </IconButton>
                    </Link>
                  </Box>
                </Stack>
              ) : (
                // Full user info for larger screens
                <Stack
                  direction="row"
                  alignItems="center"
                  gap={2}
                  sx={{ position: "relative", zIndex: 1, left: -20 }}
                >
                  <Stack direction="row" alignItems="center" gap={3}>
                    {/* <Notification /> */}
                    {/* ⭐ YOUR NEW BUTTON (center-left) */}
                    <Box display="flex" alignItems="center">
                      <IconButton disableRipple onClick={() => setSupportOpen(true)}>
                        <Support_black size={45} />
                      </IconButton>
                    </Box>
                    <Balance
                      balance={user.balance}
                      // currency={xxSmallScreen ? "" : user.balance}
                      dark={false}
                    />
                    <UserName
                      text1={common.welcome + "!"}
                      text2={user.username}
                      dark={false}
                    />
                  </Stack>
                  <Box display="flex" alignItems="center">
                    <Link to={PATHS.dashboard}>
                      <IconButton disableRipple>
                        <ProfilePhoto size={60} />
                      </IconButton>
                    </Link>
                  </Box>
                </Stack>
              )
            ) : (
              <Stack
                  direction="row"
                  alignItems="center"
                  gap={2}
                  sx={{
                    marginRight: horizontalLeft,
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {/* ⭐ YOUR NEW BUTTON (center-left) */}
                  <Box display="flex" alignItems="center">
                    <IconButton disableRipple onClick={() => setSupportOpen(true)}>
                      <Support_black size={45} />
                    </IconButton>
                  </Box>

                  {/* Existing Login Button */}
                  <VioletButton
                    onClick={() => setLoginWindowOpen(true)}
                    textStyle={{
                      fontSize: buttonFontSize,
                      fontWeight: 600,
                    }}
                  >
                    {loginLang.loginBTN}
                  </VioletButton>
                </Stack>
            )}
          </Stack>
        </Stack>

        {/* Expanded search dropdown for small/medium screens */}
        {(xxSmallScreen || smallScreen || mediumScreen) && isSearchExpanded && (
          <Box
            sx={{
              position: "absolute",
              top: headerRef.current?.offsetHeight,
              left: 0,
              right: 0,
              zIndex: 1000,
              boxSizing: "border-box",
              borderBottom: "2px solid rgba(228, 233, 248, 0.1)",
              borderBottomLeftRadius: "20px",
              borderBottomRightRadius: "20px",
              padding: "10px",
              display: "flex",
              justifyContent: "center",
              backgroundColor: "rgb(5, 9, 30)",
            }}
          >
            <Searchbar pageName={pageName} />
          </Box>
        )}

        {/* Login modal */}
        {loginWindowOpen && (
          <LoginModal close={() => setLoginWindowOpen(false)} />
        )}

        {supportOpen && (
          <SupportModal address={address} close={() => setSupportOpen(false)} />
        )}
      </>
    );
};
