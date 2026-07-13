import React from "react";
import { ConfirmationDialog } from "./common/ConfirmationDialog";
import { useUser } from "../features/user/useUser";
import { useLanguage } from "../features/localisation/useLanguage";

export const LogOutDialog = ({ close = () => {} }) => {
  // Get the localized language pack
  const {
    languagePack: {
      pack: { dashboardMenu: lang },
    },
  } = useLanguage();

  // Get the logout function from user context
  const { logOut } = useUser();

  return (
    <ConfirmationDialog
      close={close}
      message={lang.logOutConfirmationMessage}
      onConfirm={logOut}
    />
  );
};
