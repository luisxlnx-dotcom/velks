import {
  Camera,
  MessageCircle,
  Send,
  Users,
  Music2,
  PlayCircle,
  Hash,
  Gamepad2,
  BadgeCheck,
  KeyRound,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Camera,
  MessageCircle,
  Send,
  Users,
  Music2,
  PlayCircle,
  Hash,
  Gamepad2,
  BadgeCheck,
  KeyRound,
  ShieldCheck,
  TrendingUp,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? BadgeCheck;
}
