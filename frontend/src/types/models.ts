export type Role = 'USER' | 'ADMIN';

export interface Genre {
  id: number;
  name: string;
  slug: string;
}

export interface Platform {
  id: number;
  name: string;
  slug: string;
  manufacturer: string;
}

export interface Game {
  id: number;
  title: string;
  slug: string;
  description: string;
  releaseYear: number;
  developer: string;
  publisher: string;
  coverImageUrl: string;
  downloadUrl?: string | null;
  rating: number;
  featured: boolean;
  screenshots: string[];
  createdAt: string;
  updatedAt: string;
  genres: Genre[];
  platforms: Platform[];
  commentCount: number;
}

export interface User {
  id: number;
  username: string;
  email: string;
  role: Role;
  avatarUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: User | null;
  game?: {
    id: number;
    title: string;
    slug: string;
  } | null;
}

export interface WishlistItem {
  id: number;
  createdAt: string;
  game: Game | null;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface GameListResponse {
  items: Game[];
  pagination: PaginationMeta;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface ProfileResponse {
  user: User;
  wishlist: WishlistItem[];
  comments: Comment[];
}

export interface DashboardStats {
  counts: {
    games: number;
    users: number;
    comments: number;
    wishlistEntries: number;
  };
  latestUsers: User[];
  latestComments: Comment[];
}

export interface CatalogQuery {
  search?: string;
  genre?: string;
  platform?: string;
  year?: string;
  developer?: string;
  publisher?: string;
  sortBy?: string;
  order?: string;
  page?: number;
  limit?: number;
  featured?: boolean;
}

export interface GamePayload {
  title: string;
  description: string;
  releaseYear: number;
  developer: string;
  publisher: string;
  coverImageUrl: string;
  downloadUrl?: string;
  rating: number;
  featured: boolean;
  screenshots: string[];
  genreIds: number[];
  platformIds: number[];
}

export interface GenrePayload {
  name: string;
}

export interface PlatformPayload {
  name: string;
  manufacturer: string;
}
