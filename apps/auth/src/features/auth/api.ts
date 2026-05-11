import { sleep } from '@mfe/shared';
import type { LoginCredentials, AuthResponse, User } from '@mfe/types';

const MOCK_USERS: User[] = [
  {
    id: '1',
    email: 'admin@mfe.dev',
    name: 'Admin User',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=admin',
    role: 'admin',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'user@mfe.dev',
    name: 'Jane Doe',
    avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=jane',
    role: 'user',
    createdAt: '2024-03-15T00:00:00Z',
  },
];

export async function loginApi(credentials: LoginCredentials): Promise<AuthResponse> {
  await sleep(800);

  const user = MOCK_USERS.find(u => u.email === credentials.email);
  if (!user || credentials.password !== 'password123') {
    throw new Error('Invalid email or password');
  }

  return {
    user,
    token: `mock-jwt-${user.id}-${Date.now()}`,
  };
}

export async function logoutApi(): Promise<void> {
  await sleep(300);
}

export async function getMeApi(token: string): Promise<User> {
  await sleep(200);
  const userId = token.split('-')[2];
  const user = MOCK_USERS.find(u => u.id === userId);
  if (!user) throw new Error('Invalid token');
  return user;
}
