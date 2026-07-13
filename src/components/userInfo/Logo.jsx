import { Box } from "@mui/material";
import logo2x from './../../assets/media/Logo.webp';
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";

export const Logo = ({ height, width }) => {
  const { xxSmallScreen, smallScreen } = useCommonMediaQueries();

  return (
    <Box
      width={width || (xxSmallScreen ? '110px' : smallScreen ? '150px' : '196px')}
      height={height || (xxSmallScreen || smallScreen ? '32px' : '40px')}
      sx={{
        backgroundImage: `url(${xxSmallScreen ? logo2x : logo2x})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: 'contain',
      }}
    />
  );
};
