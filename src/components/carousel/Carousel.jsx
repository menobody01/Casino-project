import { Link } from "react-router-dom";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { CarouselSlide } from "./CarouselSlide";
import { useCommonMediaQueries } from "../../features/common_funcs/useCommonMediaQueries";
import CarouselView from "./Carousel.view";

export const Carousel = ({ slides }) => {
  const { smallScreen } = useCommonMediaQueries();

  return (
    <CarouselView>
      {slides?.map((slide, index) => (
        // <Link key={slide.link ?? index}>
        <Link key={slide.link ?? '' + index}>
            <CarouselSlide bgImage={smallScreen ? slide.mobilePicUrl : slide.desktopPicUrl}/>
        </Link>
      ))}
    </CarouselView>
  );
};

export default Carousel;
