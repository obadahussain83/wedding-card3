import type { LucideIcon } from "lucide-react";
import { Camera, Gem, GlassWater, HeartHandshake, MapPin, Music, Utensils } from "lucide-react";

export type ScheduleItem = { title: string; date: string; time: string; place: string; icon: LucideIcon };

export const weddingConfig = {
  groomName: "ريان",
  brideName: "بيان",
  groomFather: "السيد عبد الرباح",
  groomMother: "عواطف بقاش",
  brideFather: "السيد خالد الشري",
  brideMother: "عايدة الحاج",
  weddingDate: "2026-07-15T20:00:00+01:00",
  mainDua: "بارك الله لهما وبارك عليهما وجمع بينهما في خير",
  introText: "نتشرف بحضوركم",
  venueName: "قاعة حياة نابلس",
  venueAddress: "نابلس، فلسطين",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=قاعة%20حياة%20نابلس",
  shareTitle: "دعوة زفاف ريان وبيان",
  shareText: "نتشرف بحضوركم حفل زفاف ريان وبيان",
  music: "",
  schedule: [
    { title: "مراسم العقد", date: "2026 / 7 / 12", time: "3:30 مساءً", place: "نابلس", icon: HeartHandshake },
    { title: "استقبال الضيوف", date: "2026 / 7 / 13", time: "4:30 مساءً", place: "نابلس", icon: GlassWater },
    { title: "جلسة تصوير", date: "2026 / 7 / 14", time: "5:00 مساءً", place: "نابلس", icon: Camera },
    { title: "مأدبة العشاء", date: "2026 / 7 / 15", time: "6:30 مساءً", place: "قاعة حياة نابلس", icon: Utensils },
    { title: "حفل الأفراح", date: "2026 / 7 / 15", time: "8:00 مساءً", place: "قاعة حياة نابلس", icon: Music }
  ] satisfies ScheduleItem[]
};

export const coupleNames = `${weddingConfig.groomName} & ${weddingConfig.brideName}`;
export const DiamondIcon = Gem;
export const LocationIcon = MapPin;
