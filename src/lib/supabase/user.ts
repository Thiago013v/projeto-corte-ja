"use server";

import { createClient } from "./server";

export async function verifyIsUserAuthenticated() {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();

  if (data?.claims) {
    return true;
  } else {
    return false;
  }
}
