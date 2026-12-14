import type { ReactNode } from "react";
import { NewsNavigation } from "@/components/news/NewsComponents";
export default function NewsLayout({ children }: { children: ReactNode }) { return <><NewsNavigation/>{children}</>; }
