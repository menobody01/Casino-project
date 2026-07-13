import { ReactNode } from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import { useLanguage } from "../../../features/localisation/useLanguage";
import { useCommonMediaQueries } from "../../../features/common_funcs/useCommonMediaQueries";
import {
  titleTextStyle,
  subtitleTextStyle,
  contentTextStyle,
} from "../../../components/General_styles";
import { VioletButton } from "../../../components/VioletButton";
import BecomeAnAgentIcon from "../../../components/svg/BecomeAnAgentIcon";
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

const ListItemWithNumber = ({ text, index }) => {
  return (
    <ListItem>
      <ListItemIcon sx={{ minWidth: "auto", marginRight: "10px" }}>
        <span style={{ fontSize: "14px", color: "rgba(228, 233, 248, 0.5)" }}>
          {index + 1}.
        </span>
      </ListItemIcon>
      <ListItemText primary={text} />
    </ListItem>
  );
};

export const BecomeAnAgentPage = () => {
  const {
    languagePack: {
      pack: {
        argentina: {
          becomeAnAgent: { content },
        },
      },
    },
  } = useLanguage();

  const { smallScreen, xxSmallScreen, mediumScreen } = useCommonMediaQueries();

  return (
    <Layout pageName="Become an Agent" carouselDisabled>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginBottom: "40px",
          marginLeft:
            xxSmallScreen || smallScreen || mediumScreen ? "20px" : "0px",
        }}
      >
        <Typography sx={titleTextStyle}>{content[0]}</Typography>
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Box sx={{ zoom: xxSmallScreen || smallScreen ? 2 : 4 }}>
            <Logo />
          </Box>
        </Box>
        <Typography sx={contentTextStyle}>{content[1]}</Typography>
        <Typography sx={subtitleTextStyle}>{content[2]}</Typography>
        <Typography sx={contentTextStyle}>{content[3]}</Typography>
        <List>
          <ListItemWithMarker text={<Typography sx={contentTextStyle}>{content[4]}</Typography>} />
          <ListItemWithMarker text={<Typography sx={contentTextStyle}>{content[5]}</Typography>} />
          <ListItemWithMarker text={<Typography sx={contentTextStyle}>{content[6]}</Typography>} />
          <ListItemWithMarker text={<Typography sx={contentTextStyle}>{content[7]}</Typography>} />
        </List>
        <Typography sx={subtitleTextStyle}>{content[8]}</Typography>
        <Typography sx={contentTextStyle}>{content[9]}</Typography>
        <Typography sx={subtitleTextStyle}>{content[10]}</Typography>
        <List>
          <ListItemWithNumber text={<Typography sx={contentTextStyle}>{content[11]}</Typography>} index={0} />
          <ListItemWithNumber text={<Typography sx={contentTextStyle}>{content[12]}</Typography>} index={1} />
          <ListItemWithNumber text={<Typography sx={contentTextStyle}>{content[13]}</Typography>} index={2} />
          <ListItemWithNumber text={<Typography sx={contentTextStyle}>{content[14]}</Typography>} index={3} />
        </List>
        <Typography sx={subtitleTextStyle}>{content[15]}</Typography>
        <Typography sx={contentTextStyle}>{content[16]}</Typography>
        <Typography sx={subtitleTextStyle}>{content[17]}</Typography>
        <Typography sx={contentTextStyle}>{content[18]}</Typography>
        <Typography sx={subtitleTextStyle}>{content[19]}</Typography>
        <Typography sx={contentTextStyle}>{content[20]}</Typography>

        <Box
          sx={{
            display: "inline-flex",
            alignSelf: xxSmallScreen || smallScreen ? "center" : "flex-start",
            width: xxSmallScreen || smallScreen ? "100%" : "auto",
            justifyContent: xxSmallScreen || smallScreen ? "center" : "flex-start",
          }}
        >
          <VioletButton
            textStyle={{
              fontWeight: 600,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <BecomeAnAgentIcon fontSize="small" />
              <span>{content[0]}</span>
            </Box>
          </VioletButton>
        </Box>
      </Box>
    </Layout>
  );
};
