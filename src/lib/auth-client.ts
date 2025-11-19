// lib/auth-client.ts
import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
  baseURL: "http://localhost:5000/api/auth",
  fetchOptions:{
    credentials: "include"
  }
   
});
