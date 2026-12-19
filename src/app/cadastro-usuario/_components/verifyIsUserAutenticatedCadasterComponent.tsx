import { verifyIsUserAuthenticated } from "@/lib/supabase/user";
import CadasterUserContent from "./CadasterContent";
import { connection } from "next/server";

export default async function VerifyIsUserAutenticatedCadasterComponent() {
  await connection();

  const isUser = await verifyIsUserAuthenticated();

  return (
    <CadasterUserContent isUserAutenticated={isUser}></CadasterUserContent>
  );
}
