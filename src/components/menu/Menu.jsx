import PropTypes from "prop-types";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import { SideMenu } from "./SideMenu";
import { MobileDrawer } from "./MobileDrawer";

/**
 * Menu component handles rendering of the SideMenu or MobileDrawer
 * depending on screen size.
 */
export const Menu = ({ opened, onClose }) => {
  const { largeScreen } = useCommonMediaQueries();

  // If screen is large, render SideMenu
  if (!largeScreen) return <SideMenu />;

  // Otherwise, render MobileDrawer for smaller screens
  return <MobileDrawer opened={opened} onClose={onClose} />;
};

// Runtime prop type validation
Menu.propTypes = {
  opened: PropTypes.bool,
  onClose: PropTypes.func.isRequired
};
