export type AuthScreen = 'login' | 'signup' | 'recovery' | 'otp';

export type RecoveryStep = 'request' | 'verify' | 'reset' | 'success';

export interface User {
  email: string;
  name?: string;
  loggedIn: boolean;
  authType?: 'email' | 'google' | 'apple' | 'github' | 'facebook';
}

export interface Notification {
  type: 'success' | 'error' | 'info';
  message: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  rating: number;
  progress?: number;
  category: string;
}
