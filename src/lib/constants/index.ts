export const APP_NAME: string = process.env.NEXT_PUBLIC_APP_NAME || 'Debto';
export const APP_DESCRIPTION: string = process.env.NEXT_PUBLIC_APP_DESCRIPTION || 'Debto self-serve platform';
export const APP_BASE_URL: string = process.env.APP_BASE_URL || 'http://localhost:4100';

export const AUTH0_ORGANIZATION: string | undefined = process.env.AUTH0_ORGANIZATION;
export const AUTH0_DOMAIN: string | undefined = process.env.AUTH0_DOMAIN;

export const OPHELOS_API_URL: string | undefined = process.env.OPHELOS_API_URL;
export const OPHELOS_ORGANIZATION_ID: string | undefined = process.env.OPHELOS_ORGANIZATION_ID;

export const TABLE_SIZE = 20;
export const INACTIVITY_TIMEOUT = 20 * 60 * 1000; // 15 minutes in milliseconds
export const INACTIVITY_WARNING_TIME = 2 * 60 * 1000; // 2 minutes warning

export const DEV_LOGS: boolean = process.env.NEXT_PUBLIC_DEV_LOGS === 'true';