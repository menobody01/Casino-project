import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent } from "@mui/material";
import { useLanguage } from "../../features/localisation/useLanguage";

export const ConfirmationDialog = ({ close, message, onConfirm, onCancel = () => {} }) => {
  const { languagePack } = useLanguage();
  const [opened, setOpened] = useState(true);

  const pendingClose = () => {
    setOpened(false);
    setTimeout(() => close(), 500);
  };

  return (
    <Dialog
      maxWidth="xs"
      fullWidth
      open={opened}
      onClose={pendingClose}
    >
      <DialogContent>{message}</DialogContent>
      <DialogActions>
        <Button
          onClick={() => {
            onCancel();
            pendingClose();
          }}
          color="warning"
        >
          {languagePack.pack.common.noBTN}
        </Button>
        <Button
          color="primary"
          onClick={() => {
            onConfirm();
            pendingClose();
          }}
        >
          {languagePack.pack.common.yesBTN}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
