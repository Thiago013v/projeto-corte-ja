"use server";

import { createClient } from "./server";

export async function deleteNotification(notificationId: string | undefined) {
  if (!notificationId) {
    return;
  }

  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  await supabase
    .from("notifications")
    .delete()
    .eq("user_id", data.user?.id)
    .eq("notification_id", notificationId);
}

export async function readNotification(notificationId: string | undefined) {
  if (!notificationId) {
    return;
  }

  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("notification_id", notificationId)
    .eq("user_id", data.user?.id);

  console.log(error);
}
