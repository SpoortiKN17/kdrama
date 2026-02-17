
export interface Drama {
  id: string;
  title: string;
  originalTitle: string;
  description: string;
  rating: number;
  episodes: number;
  year: number;
  genres: string[];
  cast: string[];
  imageUrl: string;
  bannerUrl: string;
  trending?: boolean;
}

export interface RecommendationResponse {
  recommendations: {
    title: string;
    reason: string;
    matchingGenres: string[];
  }[];
}
