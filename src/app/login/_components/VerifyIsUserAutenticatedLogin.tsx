import { verifyIsUserAuthenticated } from "@/lib/supabase/user";
import LoginContent from "./LoginContent";
import { connection } from "next/server";

export default async function VerifyIsUserAutenticatedLoginComponent() {
  await connection();

  const isUser = await verifyIsUserAuthenticated();

  return <LoginContent isUserAutenticated={isUser}></LoginContent>;
}
