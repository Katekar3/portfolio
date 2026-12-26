import { redirect } from "next/navigation";

// About now lives on the home page. Old links still work.
export default function AboutPage() {
  redirect("/#about");
}
