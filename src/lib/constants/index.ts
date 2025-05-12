export const APP_NAME: string = process.env.NEXT_PUBLIC_APP_NAME || 'Debto';
export const APP_DESCRIPTION: string = process.env.NEXT_PUBLIC_APP_DESCRIPTION || 'Debto self-serve platform';
export const SERVER_URL: string = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:4100';

export const AUTH0_ORGANIZATION: string | undefined = process.env.AUTH0_ORGANIZATION;
export const AUTH0_DOMAIN: string | undefined = process.env.AUTH0_DOMAIN;

export const PRODUCT_LIMIT: number = 4;

export const OPHELOS_API_URL: string | undefined = process.env.OPHELOS_API_URL;
export const OPHELOS_ORGANIZATION_ID: string | undefined = process.env.OPHELOS_ORGANIZATION_ID;