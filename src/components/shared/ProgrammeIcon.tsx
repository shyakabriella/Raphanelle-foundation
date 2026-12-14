import {
  GraduationCap,
  HeartPulse,
  Accessibility,
  BookOpen,
  ShieldCheck,
  Users,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import type { ProgrammeIconName } from "@/types/programme";

const iconMap: Record<ProgrammeIconName, LucideIcon> = {
  "graduation-cap": GraduationCap,
  "heart-pulse": HeartPulse,
  accessibility: Accessibility,
  "book-open": BookOpen,
  "shield-check": ShieldCheck,
  users: Users,
};

type ProgrammeIconProps = LucideProps & { name: ProgrammeIconName };

export default function ProgrammeIcon({ name, ...props }: ProgrammeIconProps) {
  const Icon = iconMap[name];
  return <Icon {...props} />;
}
