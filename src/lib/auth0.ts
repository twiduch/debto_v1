import { Auth0Client } from "@auth0/nextjs-auth0/server"
import { AUTH0_ORGANIZATION, APP_BASE_URL } from "@/lib/constants"

export const auth0 = new Auth0Client({
  signInReturnToPath: "/dashboard",
  authorizationParameters: {
    organization: AUTH0_ORGANIZATION
  }
});
