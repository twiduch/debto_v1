import { auth0 } from './auth0';
import { cache } from 'react';
import { User } from '@/types/auth';

// This function is cached for the request lifecycle
export const getUser = cache(async (): Promise<User | null> => {
  const session = await auth0.getSession();
  return session?.user || null;
});

// Use this to check if the user is authenticated
export const isAuthenticated = async (): Promise<boolean> => {
  const user = await getUser();
  return !!user;
}
