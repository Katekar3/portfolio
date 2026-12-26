import type { ReactNode } from "react";
import PageIn from "@/components/PageIn";

// Also animates list -> project and project -> project
export default function Template({ children }: { children: ReactNode }) {
  return <PageIn>{children}</PageIn>;
}
