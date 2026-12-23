import Carousel from "./components/Carousel";
import RecipesCarousel from "./components/RecipesCarousel";
import GenericCarousel from "./components/GenericCarousel";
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

      <h2>קרוסלת מתכונים מהשרת</h2>
      <RecipesCarousel intervalSeconds={4} />

  <h2>קרוסלה גנרית</h2>
<GenericCarousel intervalSeconds={5}>
  <div className="gif-slide">
    <img src="/mimi.gif" alt="מימי" />
    <span className="gif-caption">I LOVE YOU❤️</span>
  </div>
  <div className="gif-slide">
    <img src="/eiti.gif" alt="איטי" />
    <span className="gif-caption">אין עלינו🎉🎉</span>
  </div>
</GenericCarousel>
    </main>
  );
}