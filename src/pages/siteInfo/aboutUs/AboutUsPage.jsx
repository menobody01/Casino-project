import { Box, Typography, List, ListItem, ListItemIcon } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import { useLanguage } from "./../../../features/localisation/useLanguage";
import { useCommonMediaQueries } from "./../../../features/common_funcs/useCommonMediaQueries";
import {
  titleTextStyle,
  subtitleTextStyle,
  contentTextStyle,
} from "../../../components/General_styles";
import { VioletButton } from "../../../components/VioletButton";
import HeadMicrophoneIcon from "../../../components/svg/HeadMicrophoneIcon";
import { Logo } from "../../../components/logo/Logo";
import { Layout } from "../../../components/Layout";

const ListItemWithMarker = ({ text }) => {
  return (
    <ListItem>
      <ListItemIcon sx={{ minWidth: "auto", marginRight: "10px" }}>
        <CircleIcon
          sx={{ fontSize: "12px", color: "rgba(228, 233, 248, 0.5)" }}
        />
      </ListItemIcon>
      {text}
    </ListItem>
  );
};

export const AboutUsPage = () => {
  const {
    languagePack: {
      pack: {
        argentina: {
          aboutUs: { content },
        },
      },
    },
  } = useLanguage();

  const { smallScreen, xxSmallScreen } = useCommonMediaQueries();

  return (
    <Layout pageName={"About Us"} carouselDisabled>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginBottom: "40px",
        }}
      >
        <Typography sx={{ ...titleTextStyle, ...(xxSmallScreen && { fontSize: '16px' }) }}>
          {content[0]}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box sx={{ zoom: xxSmallScreen || smallScreen ? 2.5 : 4 }}>
            <Logo />
          </Box>
        </Box>
        <Typography sx={contentTextStyle}>{content[1]}</Typography>
        <Typography sx={subtitleTextStyle}>{content[2]}</Typography>
        <Typography sx={contentTextStyle}>{content[3]}</Typography>
        <List>
          {[4,5,6,7,8,9].map(i => (
            <ListItemWithMarker
              key={i}
              text={<Typography sx={contentTextStyle}>{content[i]}</Typography>}
            />
          ))}
        </List>
        <Typography sx={subtitleTextStyle}>{content[10]}</Typography>
        <Typography sx={contentTextStyle}>{content[11]}</Typography>
        <List>
          {[12,13,14,15].map(i => (
            <ListItemWithMarker
              key={i}
              text={<Typography sx={contentTextStyle}>{content[i]}</Typography>}
            />
          ))}
        </List>
        <Typography sx={contentTextStyle}>{content[16]}</Typography>
        <Box
          sx={{
            display: "inline-flex",
            alignSelf: xxSmallScreen || smallScreen ? "center" : "flex-start",
            width: xxSmallScreen || smallScreen ? "100%" : "auto",
            justifyContent: xxSmallScreen || smallScreen ? "center" : "flex-start",
          }}
        >
          <VioletButton
            textStyle={{ fontWeight: 600 }}
            onClick={() => window.Tawk_API?.maximize?.()}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <HeadMicrophoneIcon fontSize="small" />
              <span>{content[17]}</span>
            </Box>
          </VioletButton>
        </Box>
      </Box>
    </Layout>
  );
};
