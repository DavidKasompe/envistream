// Fallback images for different aspect ratios
export const fallbackImages = {
  cover: "https://cdn.myanimelist.net/images/anime/4/19644.jpg",
  banner: "https://cdn.myanimelist.net/images/anime/4/19644l.jpg",
  poster: "https://cdn.myanimelist.net/images/anime/4/19644.jpg",
  thumbnail: "https://cdn.myanimelist.net/images/anime/4/19644.jpg",
  episode: "https://cdn.myanimelist.net/images/anime/4/19644.jpg"
};

// Function to get a fallback image URL
export const getImageFallback = (imageUrl: string | null | undefined): string => {
  if (!imageUrl) {
    // Return a random placeholder image from picsum
    return `https://picsum.photos/400/600?random=${Math.random()}`;
  }
  return imageUrl;
};

// Function to handle image load errors
export const handleImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
  const img = event.target as HTMLImageElement;
  const fallbackType = img.getAttribute('data-fallback-type') || 'cover';
  img.src = fallbackImages[fallbackType as keyof typeof fallbackImages];
};
