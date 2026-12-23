import Carousel from "./components/Carousel";

const LOCAL_IMAGES = [
  { src: "/IMG_1322.JPG", alt: "שקופית 1" },
  { src: "/IMG_7058.JPG", alt: "שקופית 2" },
  { src: "/IMG_7420.JPG", alt: "שקופית 3" },
  { src: "/IMG_0139.JPG", alt: "שקופית 4" },
  { src: "/IMG_5647.png", alt: "שקופית 5" },
  { src: "/IMG_5896.JPG", alt: "שקופית 6" },
  { src: "/IMG_7480.JPG", alt: "שקופית 7" },
  { src: "/IMG_7512.JPG", alt: "שקופית 8" },
  { src: "/IMG_20261101_200459_222.jpg", alt: "שקופית 9" },
  { src: "/IMG_20261114_183308_149.jpg", alt: "שקופית 10" },


];

export default function App() {
  return (
    <main>
      <h1>קרוסלת תמונות</h1>
      <Carousel images={LOCAL_IMAGES} intervalSeconds={3} />
    </main>
  );
}