import { useEffect } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../utils/store";
import { removeError } from "../../features/errorSlice";
import s from "./ApiErrorDialogCss.module.css";
import { clearToken, clearUser } from "../../features/user/userSlice";
import { useLanguage } from "../../features/localisation/useLanguage";

export const ApiErrorDialog = () => {
  const dispatch = useAppDispatch();
  const {
    languagePack: {
      pack: { common: lang },
    },
  } = useLanguage();
  const error = useAppSelector((state) => state.errors.apiError ?? null);

  useEffect(() => {
    if (error?.code === 12) {
      dispatch(clearToken());
      dispatch(clearUser());
      dispatch(removeError());
    }
  }, [dispatch, error]);

  return (
    <Dialog
      maxWidth="xs"
      fullWidth
      open={Boolean(error) && error?.code !== 12}
      onClick={() => {
        dispatch(removeError());
      }}
      sx={{
        "&.MuiDialog-root": {
          zIndex: 120000,
        },
      }}
    >
      <DialogTitle classes={{ root: s.alert }}>
        {error && `${lang.errorCodeTitle}: ${error.code}`}
      </DialogTitle>
      <DialogContent>{error && error.message}</DialogContent>
      <DialogActions>
        <Button
          autoFocus
          color="error"
          variant="contained"
          onClick={() => dispatch(removeError())}
        >
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
};
