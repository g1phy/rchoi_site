export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: Date;
}

export interface UserPublic {
  id: string;
  username: string;
  email: string;
}
