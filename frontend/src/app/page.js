import { redirect } from "next/navigation";

export default function Home() {
  // use login as entry point
  redirect("/login");
}
