/**
 * Imports all images from the carousel directory
 */
const images = import.meta.glob("../assets/images/carousel/*", {
  eager: true,
  import: "default",
}) as Record<string, string>

export const carouselImages = Object.values(images)
