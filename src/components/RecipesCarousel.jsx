import { useEffect, useState } from "react";
import Carousel from "./Carousel";

const RECIPES_URL = "https://dummyjson.com/recipes?limit=6&select=name,image";

export default function RecipesCarousel({ intervalSeconds = 4 }) {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRecipes() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(RECIPES_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const recipes = Array.isArray(data?.recipes) ? data.recipes : [];
        setImages(recipes.map((r) => ({ src: r.image, alt: r.name })));
      } catch (err) {
        if (err?.name === "AbortError") return;
        setError(err?.message || "שגיאה בטעינת המתכונים מהשרת");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadRecipes();
    return () => controller.abort();
  }, []);

  if (loading) {
    return <div className="carousel-message">טוען מתכונים...</div>;
  }

  if (error) {
    return <div className="carousel-message carousel-message-error">{error}</div>;
  }

  return <Carousel images={images} intervalSeconds={intervalSeconds} />;
}