import { apiClient } from './client';
import type {
  AuthResponse,
  CatalogQuery,
  Comment,
  DashboardStats,
  Game,
  GameListResponse,
  GamePayload,
  Genre,
  GenrePayload,
  Platform,
  PlatformPayload,
  ProfileResponse,
  User,
  WishlistItem,
} from '../../types/models';

export const retroApi = {
  register: async (payload: {
    username: string;
    email: string;
    password: string;
    avatarUrl?: string;
  }) => {
    const { data } = await apiClient.post<AuthResponse>('/auth/register', payload);
    return data;
  },
  login: async (payload: { email: string; password: string }) => {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', payload);
    return data;
  },
  me: async () => {
    const { data } = await apiClient.get<ProfileResponse>('/auth/me');
    return data;
  },
  getGames: async (params: CatalogQuery) => {
    const { data } = await apiClient.get<GameListResponse>('/games', { params });
    return data;
  },
  getGameBySlug: async (slug: string) => {
    const { data } = await apiClient.get<Game>(`/games/slug/${slug}`);
    return data;
  },
  createGame: async (payload: GamePayload) => {
    const { data } = await apiClient.post<{ message: string; game: Game }>('/games', payload);
    return data;
  },
  updateGame: async (id: number, payload: GamePayload) => {
    const { data } = await apiClient.put<{ message: string; game: Game }>(`/games/${id}`, payload);
    return data;
  },
  deleteGame: async (id: number) => {
    const { data } = await apiClient.delete<{ message: string }>(`/games/${id}`);
    return data;
  },
  getGenres: async () => {
    const { data } = await apiClient.get<Genre[]>('/genres');
    return data;
  },
  createGenre: async (payload: GenrePayload) => {
    const { data } = await apiClient.post<{ message: string; genre: Genre }>('/genres', payload);
    return data;
  },
  updateGenre: async (id: number, payload: GenrePayload) => {
    const { data } = await apiClient.put<{ message: string; genre: Genre }>(`/genres/${id}`, payload);
    return data;
  },
  deleteGenre: async (id: number) => {
    const { data } = await apiClient.delete<{ message: string }>(`/genres/${id}`);
    return data;
  },
  getPlatforms: async () => {
    const { data } = await apiClient.get<Platform[]>('/platforms');
    return data;
  },
  createPlatform: async (payload: PlatformPayload) => {
    const { data } = await apiClient.post<{ message: string; platform: Platform }>(
      '/platforms',
      payload
    );
    return data;
  },
  updatePlatform: async (id: number, payload: PlatformPayload) => {
    const { data } = await apiClient.put<{ message: string; platform: Platform }>(
      `/platforms/${id}`,
      payload
    );
    return data;
  },
  deletePlatform: async (id: number) => {
    const { data } = await apiClient.delete<{ message: string }>(`/platforms/${id}`);
    return data;
  },
  getGameComments: async (gameId: number) => {
    const { data } = await apiClient.get<Comment[]>(`/games/${gameId}/comments`);
    return data;
  },
  getAllComments: async () => {
    const { data } = await apiClient.get<Comment[]>('/comments');
    return data;
  },
  addComment: async (gameId: number, content: string) => {
    const { data } = await apiClient.post<{ message: string; comment: Comment }>(
      `/games/${gameId}/comments`,
      { content }
    );
    return data;
  },
  updateComment: async (commentId: number, content: string) => {
    const { data } = await apiClient.put<{ message: string; comment: Comment }>(
      `/comments/${commentId}`,
      { content }
    );
    return data;
  },
  deleteComment: async (commentId: number) => {
    const { data } = await apiClient.delete<{ message: string }>(`/comments/${commentId}`);
    return data;
  },
  getWishlist: async () => {
    const { data } = await apiClient.get<WishlistItem[]>('/wishlist');
    return data;
  },
  addToWishlist: async (gameId: number) => {
    const { data } = await apiClient.post<{ message: string; item: WishlistItem }>(
      `/wishlist/${gameId}`
    );
    return data;
  },
  removeFromWishlist: async (gameId: number) => {
    const { data } = await apiClient.delete<{ message: string }>(`/wishlist/${gameId}`);
    return data;
  },
  updateProfile: async (payload: { username?: string; email?: string; avatarUrl?: string }) => {
    const { data } = await apiClient.put<AuthResponse>('/users/profile', payload);
    return data;
  },
  getUsers: async () => {
    const { data } = await apiClient.get<User[]>('/users');
    return data;
  },
  deleteUser: async (id: number) => {
    const { data } = await apiClient.delete<{ message: string }>(`/users/${id}`);
    return data;
  },
  getStats: async () => {
    const { data } = await apiClient.get<DashboardStats>('/admin/stats');
    return data;
  },
};
