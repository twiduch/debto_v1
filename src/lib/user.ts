import { auth0 } from './auth0';
import { cache } from 'react';

// This function is cached for the request lifecycle
export const getUser = cache(async () => {
  const session = await auth0.getSession();
  return session?.user || null;
});

// Use this to check if the user is authenticated
export async function isAuthenticated() {
  const user = await getUser();
  return !!user;
}
