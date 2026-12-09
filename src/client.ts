
import { ClientBuilder } from "@commercetools/ts-client";
import { createApiBuilderFromCtpClient } from "@commercetools/platform-sdk";
import dotenv from "dotenv";

dotenv.config();

// 1. Read configuration
const projectKey = process.env.CTP_PROJECT_KEY!;
const clientId = process.env.CTP_CLIENT_ID!;
const clientSecret = process.env.CTP_CLIENT_SECRET!;
const authUrl = process.env.CTP_AUTH_URL!;
const apiUrl = process.env.CTP_API_URL!;
const scopes = process.env.CTP_SCOPES!.split(" ");

// 2. Authentication configuration
const authMiddlewareOptions = {
  host: authUrl,
  projectKey,
  credentials: {
    clientId,
    clientSecret,
  },
  scopes,
  httpClient: fetch,
};

// 3. HTTP configuration
const httpMiddlewareOptions = {
  host: apiUrl,
  httpClient: fetch,
};

// 4. Build the client
const ctpClient = new ClientBuilder()
  .withProjectKey(projectKey)
  .withClientCredentialsFlow(authMiddlewareOptions)
  .withHttpMiddleware(httpMiddlewareOptions)
  .build();

// 5. Create API root
export const apiRoot = createApiBuilderFromCtpClient(
  ctpClient
).withProjectKey({ projectKey });
