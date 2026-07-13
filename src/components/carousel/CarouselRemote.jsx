import useBannerCollection from "../../features/banners/hooks/useBannerCollection";
import { Carousel } from "./Carousel";

const CarouselRemote = ({ collectionName, keyword }) => {
  const slides = useBannerCollection(collectionName, keyword);

  if (!slides || slides.length === 0) return null;

  return <Carousel slides={slides} />;
};

export default CarouselRemote;
