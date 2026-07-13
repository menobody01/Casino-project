import { useRef } from "react";
import { Box } from "@mui/material";
import Button from "../../assets/media/direction.png"
//import Button from "../../../assets/carousel_button.png";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel as ResponsiveCarousel } from "react-responsive-carousel";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";

const CarouselView = ({ children }) => {
  const { smallScreen, mediumScreen } = useCommonMediaQueries();
  const carouselRef = useRef(null);

  return (
    <Box
      p={mediumScreen ? "0 0 40px" : "0 40px"}
      sx={{
        ".carousel .slider-wrapper": {
          width: smallScreen ? "100%" : "92%",
          zIndex: 1,
          position: "relative",
        },
        ".carousel .control-dots": {
          zIndex: 2,
          marginBottom: smallScreen ? "-34px" : "",
          position: "absolute",
          left: "50%",
          transform: "translateX(-50%)",
          width: "fit-content",
          backgroundColor: "#292f4963",
          backdropFilter: "blur(8px)",
          padding: "10px",
          borderRadius: "8px",
          display: "flex",
        },
        ".dot.selected": {
          background: "#B431AD",
        },
        ".dot": {
          background: "#505a80",
        },
        ".carousel.carousel-slider": {
          overflow: "visible",
        },
      }}
    >
      <ResponsiveCarousel
        showThumbs={false}
        ref={carouselRef}
        autoPlay
        infiniteLoop
        showStatus={false}
        interval={6000}
        showArrows={!smallScreen}
        renderArrowPrev={(prev) => {
          if (smallScreen) return null;
          return (
            <>
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "0",
                  transform: "translateY(-50%)",
                  height: "80%",
                }}
              >
                <img src={Button} height="100%" alt="Prev" />
              </Box>
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "0",
                  transform: "translateY(-50%)",
                  height: "80%",
                  zIndex: 2,
                  width: "120px",
                  cursor: "pointer",
                }}
                onClick={prev}
              />
            </>
          );
        }}
        renderArrowNext={(next) => {
          if (smallScreen) return null;
          return (
            <>
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  right: "0",
                  transform: "translateY(-50%)",
                  height: "80%",
                }}
              >
                <img
                  src={Button}
                  height="100%"
                  style={{ transform: "rotate(180deg)" }}
                  alt="Next"
                />
              </Box>
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  right: "0",
                  transform: "translateY(-50%)",
                  height: "80%",
                  zIndex: 2,
                  width: "120px",
                  cursor: "pointer",
                }}
                onClick={next}
              />
            </>
          );
        }}
      >
        {children}
      </ResponsiveCarousel>
    </Box>
  );
};

export default CarouselView;
