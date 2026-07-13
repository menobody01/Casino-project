import { useState, useEffect } from "react";
import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Stack,
  TextField,
  useTheme
} from "@mui/material";
import { useUser } from "../features/user/useUser";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useLanguage } from "../features/localisation/useLanguage";
import Typography from "@mui/material/Typography";
import { useCommonMediaQueries } from "../features/common_funcs/useCommonMediaQueries";
import LogoutIcon from "@mui/icons-material/Logout";
import Config from "../utils/config";
import useChangePassword from "../features/user/hooks/useChangePassword";
import { LogOutDialog } from "./LogoutDialog";

const AUTO_LOGOUT_KEY = `${Config.localStoragePrefix}autoLogoutTime`;
const ONE_HOUR_MS = 60 * 60 * 1000;

const ForcedPasswordChange = () => {
  const [justMounted, setJustMounted] = useState(true);
  const [showLogout, setShowLogout] = useState(false);
  const {
    languagePack: {
      pack: { changePassword: passwordLang, common: commonLang }
    }
  } = useLanguage();
  const { user, token, refreshUserInfo, logOut } = useUser();
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const {
    typography: { pxToRem }
  } = useTheme();
  const { xs } = useCommonMediaQueries();

  const {
    oldPassword,
    password,
    passwordConfirm,
    setOldPassword,
    setPassword,
    setPasswordConfirm,
    submitPasswordHandler,
    isChangePasswordLoading,
    oldPasswordError,
    passwordError,
    passwordConfirmError,
    isFormValid
  } = useChangePassword();

  useEffect(() => {
    if (justMounted) {
      let logoutTimer;

      refreshUserInfo(() => {
        if (user?.status === "PASSWORD_RESET_REQUIRED") {
          const storedLogoutTime = localStorage.getItem(AUTO_LOGOUT_KEY);

          if (storedLogoutTime) {
            const logoutTime = parseInt(storedLogoutTime, 10);
            const currentTime = Date.now();

            if (currentTime >= logoutTime) {
              logOut();
            } else {
              const timeRemaining = logoutTime - currentTime;
              logoutTimer = setTimeout(() => {
                logOut();
              }, timeRemaining);
            }
          } else {
            const logoutTime = Date.now() + ONE_HOUR_MS;
            localStorage.setItem(AUTO_LOGOUT_KEY, logoutTime.toString());

            logoutTimer = setTimeout(() => {
              logOut();
            }, ONE_HOUR_MS);
          }
        } else {
          localStorage.removeItem(`${Config.localStoragePrefix}autoLogoutTime`);
        }
      });

      setJustMounted(false);

      return () => {
        if (logoutTimer) clearTimeout(logoutTimer);
      };
    }
  }, [justMounted, logOut, refreshUserInfo, user?.status]);

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100dvh"
      width="100vw"
      sx={{ overflowY: "auto" }}
    >
      {user && token && (
        <>
          <Stack maxWidth="600px" gap={2} width="100%" p={1}>
            <Typography
              variant="h1"
              fontSize={pxToRem(xs ? 18 : 30)}
              textAlign="center"
            >
              {passwordLang.forcedChangeMessage}
            </Typography>

            {/* Old Password */}
            <Box display="flex" gap={1} alignItems="start">
              <IconButton
                onClick={() => setShowOldPassword(!showOldPassword)}
                aria-label={passwordLang.togglePasswordVisibility}
                size="small"
              >
                {showOldPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </IconButton>
              <TextField
                variant="outlined"
                size="small"
                placeholder={passwordLang.oldPasswordPlaceholder}
                value={oldPassword}
                onChange={(event) => setOldPassword(event.target.value)}
                type={showOldPassword ? "text" : "password"}
                helperText={oldPasswordError}
                error={oldPasswordError !== null}
                sx={{ flex: 1 }}
              />
            </Box>

            {/* New Password */}
            <Box display="flex" gap={1} alignItems="start">
              <IconButton
                onClick={() => setShowPassword(!showPassword)}
                aria-label={passwordLang.togglePasswordVisibility}
                size="small"
              >
                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </IconButton>
              <TextField
                variant="outlined"
                size="small"
                placeholder={passwordLang.passwordPlaceholder}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type={showPassword ? "text" : "password"}
                helperText={passwordError}
                error={passwordError !== null}
                sx={{ flex: 1 }}
              />
            </Box>

            {/* Confirm Password */}
            <Box display="flex" gap={1} alignItems="start">
              <IconButton
                onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                aria-label={passwordLang.togglePasswordVisibility}
                size="small"
              >
                {showPasswordConfirm ? (
                  <VisibilityOffIcon />
                ) : (
                  <VisibilityIcon />
                )}
              </IconButton>
              <TextField
                variant="outlined"
                size="small"
                placeholder={passwordLang.passwordConfirmPlaceholder}
                value={passwordConfirm}
                onChange={(event) => setPasswordConfirm(event.target.value)}
                type={showPasswordConfirm ? "text" : "password"}
                helperText={passwordConfirmError}
                error={passwordConfirmError !== null}
                sx={{ flex: 1 }}
              />
            </Box>

            {/* Buttons */}
            <Box display="flex" justifyContent="center" gap={2}>
              <Button
                disabled={isChangePasswordLoading}
                variant="contained"
                size="large"
                onClick={() => setShowLogout(true)}
                sx={{
                  "&.Mui-disabled": {
                    backgroundImage: "none",
                    backgroundColor: "#525252",
                    color: "#9b9b9b"
                  }
                }}
              >
                <LogoutIcon />
              </Button>

              <Button
                disabled={isChangePasswordLoading || !isFormValid}
                variant="contained"
                size="large"
                onClick={() =>
                  submitPasswordHandler(() =>
                    refreshUserInfo(() => {
                      if (user?.status === "ACTIVE") {
                        localStorage.removeItem(
                          `${Config.localStoragePrefix}autoLogoutTime`
                        );
                      }
                    })
                  )
                }
                startIcon={
                  isChangePasswordLoading && (
                    <CircularProgress size={16} color="inherit" />
                  )
                }
                sx={{
                  "&.Mui-disabled": {
                    backgroundImage: "none",
                    backgroundColor: "#525252",
                    color: "#9b9b9b"
                  }
                }}
              >
                {commonLang.submitBTN}
              </Button>
            </Box>
          </Stack>

          {showLogout && <LogOutDialog close={() => setShowLogout(false)} />}
        </>
      )}
    </Box>
  );
};

export default ForcedPasswordChange;
