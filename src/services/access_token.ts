import { AUTH0_DOMAIN } from "@/lib/constants";
import { devLog } from "@/lib/utils";

let cachedToken: string | null = null;
let tokenExpiry = 0;

export const resetTokenCache = () => {
  cachedToken = null;
  tokenExpiry = 0;
};

const getAccessToken = async () => {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && tokenExpiry > now + 120) {
    return cachedToken;
  }
  devLog("not cached")

  const response = await fetch(`https://${AUTH0_DOMAIN}/oauth/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      client_id: process.env.OPHELOS_AUTH0_CLIENT_ID,
      client_secret: process.env.OPHELOS_AUTH0_CLIENT_SECRET,
      audience: process.env.OPHELOS_AUTH0_AUDIENCE,
      grant_type: 'client_credentials'
    })
  });

  if (!response.ok) {
    throw new Error('Failed to fetch access token');
  }
  const data = await response.json();
  devLog("access token from Auth0", data)

  cachedToken = data.access_token;
  tokenExpiry = now + data.expires_in;
  return cachedToken;
};

export default getAccessToken;
