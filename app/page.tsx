import { redirect } from "next/navigation";

export default function HomePage() {
  // If you want to redirect, use this pattern:
  redirect("/dashboard");
  return null; // Prevents React warning about missing return
}
