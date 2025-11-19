import { headers } from "next/headers";
import { cache } from "react";
import { authClient } from "./auth-client";


export const getServerSession = cache(async () => {
  console.log("getServerSession");
  return await authClient.getAccessToken({ headers: await headers() });
});