"use client";

import {
  Award,
  Briefcase,
  Crown,
  Flame,
  Footprints,
  Gift,
  Landmark,
  Moon,
  Shield,
  Shirt,
  Sparkles,
  Star,
  Timer,
  Zap,
} from "lucide-react";
import type { BadgeIconName, RankIconName } from "@/lib/store";

export function RankIcon({
  name,
  className = "h-3.5 w-3.5",
}: {
  name: RankIconName;
  className?: string;
}) {
  switch (name) {
    case "shirt":
      return <Shirt className={className} />;
    case "briefcase":
      return <Briefcase className={className} />;
    case "star":
      return <Star className={className} />;
    case "award":
      return <Award className={className} />;
    case "landmark":
      return <Landmark className={className} />;
    case "crown":
      return <Crown className={className} />;
  }
}

export function BadgeIcon({
  name,
  className = "h-5 w-5",
}: {
  name: BadgeIconName;
  className?: string;
}) {
  switch (name) {
    case "footprints":
      return <Footprints className={className} />;
    case "flame":
      return <Flame className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "zap":
      return <Zap className={className} />;
    case "gift":
      return <Gift className={className} />;
    case "shield":
      return <Shield className={className} />;
    case "moon":
      return <Moon className={className} />;
    case "timer":
      return <Timer className={className} />;
    case "landmark":
      return <Landmark className={className} />;
    case "crown":
      return <Crown className={className} />;
    case "award":
      return <Award className={className} />;
  }
}
