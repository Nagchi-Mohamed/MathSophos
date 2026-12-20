import { redirect } from "next/navigation";

export default function LegacyAuthRegisterRedirect() {
  redirect("/register");
}
