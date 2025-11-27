import { UserPublic } from './user';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface AuthResponse {
  success: boolean;
  user?: UserPublic;
  sessionId?: string;
  error?: string;
}
