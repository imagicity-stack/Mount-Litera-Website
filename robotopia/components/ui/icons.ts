import {
  Bot,
  Cog,
  Layers,
  Megaphone,
  Pill,
  School,
  ShieldAlert,
  Siren,
  Sparkles,
  Store,
  Users,
  type LucideIcon
} from 'lucide-react';

/** Icon names used in content/site.ts. Add a new one here if you add a new icon name there. */
export const icons: Record<string, LucideIcon> = {
  bot: Bot,
  cog: Cog,
  layers: Layers,
  megaphone: Megaphone,
  pill: Pill,
  school: School,
  shield: ShieldAlert,
  siren: Siren,
  sparkles: Sparkles,
  store: Store,
  users: Users
};

export function iconFor(name: string): LucideIcon {
  return icons[name] ?? Sparkles;
}
