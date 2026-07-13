import { Layout } from "../components/Layout";
import { useLanguage } from "../features/localisation/useLanguage";
import { useContext, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AppContext } from "../AppContext";
import { callApi } from "../utils/Utils";
import CustomAlert from "../components/CustomAlert";
import DivLoading from "../components/DivLoading";
import { Box, Stack } from "@mui/material";
import { useUser } from "../features/user/useUser";
import { enqueueSnackbar } from "notistack";
import "animate.css";

export const SportPage = () => {
  const pageTitle = "Sports";
  const { contextData } = useContext(AppContext);
  const [sportsEmbedUrl, setSportsEmbedUrl] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [messageCustomAlert, setMessageCustomAlert] = useState(["", ""]);
  const location = useLocation();
  const { user, token } = useUser();

  if (!(user && token)) {
    enqueueSnackbar("Deberías iniciar sesión.", {
      variant: "error",
      autoHideDuration: 5000,
      onExited: () => {
        window.location.href = "/";
      },
    });
    return;
  }
  
  const {
    languagePack: {
      pack: {
        argentina: { headerMenu: menuLang },
      },
    },
  } = useLanguage();

  useEffect(() => {    
    loadSportsPage();
  }, [location.pathname]);

  const loadSportsPage = () => {
    setIsLoading(true);
    callApi(contextData, "GET", "/get-page?page=sports", callbackGetPage, null);
  };

  const callbackGetPage = (result) => {
    if (result.status === 500 || result.status === 422) {
      setMessageCustomAlert(["error", result.message]);
    } else {
      setSportsEmbedUrl(result.data.url_embed);
      setIsLoading(false);
    }
  };
  const handleAlertClose = () => {
    setMessageCustomAlert(["", ""]);
  };

  return (
    <Stack
      sx={{
        background: "rgb(5, 9, 30)",
        height: "100dvh",
      }}
    >
      <CustomAlert message={messageCustomAlert} onClose={handleAlertClose} />

      <div className="app__main" style={{height: "100dvh"}}>
        {isLoading ? (
          <div className="app__main-content">
            <DivLoading />
          </div>
        ) : sportsEmbedUrl ? (
          <div className="game-iframe-view_gameIframeWrapper game-iframe-view_sportbook">
            <iframe
              
              src={sportsEmbedUrl}
              title="Sportsbook"
              className="game-iframe-view_gameIframe game-iframe-view_sportbook"
              allowFullScreen
              loading="lazy"
              onError={(e) => {
                setMessageCustomAlert(["error", "No se pudo cargar el sportsbook. Intente recargar la página."]);
              }}
            />
          </div>
        ) : (
          <div className="game-iframe-view_gameIframeWrapper game-iframe-view_sportbook" style={{height: "100dvh"}}>
            <div className="no-game">
              <div className="leftWrapper">
                <p className="forbiddenNumber">
                  403
                </p>
                <p className="forbiddenText">
                  Forbidden: Access is denied.
                  Sorry, your location is not covered by our service.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Stack>
  );
};

export default SportPage;