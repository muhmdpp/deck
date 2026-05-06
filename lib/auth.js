import { headers } from "next/headers";

export function checkApiAuth() {
  const headersList = headers();
  const authHeader = headersList.get("authorization");
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "watermelon123";

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }

  const token = authHeader.split(" ")[1];
  return token === ADMIN_PASSWORD;
}
