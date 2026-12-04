import {
  Users, Building2, ShieldCheck, UserCheck, FileText, Mail, Send, KeyRound, ClipboardCheck, MapPin, Camera,
  FileSignature, Upload, Factory, Ruler, Scissors, Calculator, CalendarClock, Boxes, Gauge, Layers, Database,
  Server, Cloud, Lock, Eye, Bell, Search, BarChart3, CircleCheck, Undo2, Cog, FileSpreadsheet, UserCog, Crown,
  Package, Truck, Globe, Map, Shirt, Wrench, Timer, ListChecks, PlayCircle, Flag, Ban, ScrollText, Smartphone,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  users: Users, building: Building2, shield: ShieldCheck, usercheck: UserCheck, file: FileText, mail: Mail, send: Send,
  key: KeyRound, clipboard: ClipboardCheck, pin: MapPin, camera: Camera, sign: FileSignature, upload: Upload,
  factory: Factory, ruler: Ruler, scissors: Scissors, calc: Calculator, calendar: CalendarClock, boxes: Boxes,
  gauge: Gauge, layers: Layers, db: Database, server: Server, cloud: Cloud, lock: Lock, eye: Eye, bell: Bell,
  search: Search, chart: BarChart3, check: CircleCheck, undo: Undo2, cog: Cog, sheet: FileSpreadsheet,
  usercog: UserCog, crown: Crown, package: Package, truck: Truck, globe: Globe, map: Map, shirt: Shirt,
  wrench: Wrench, timer: Timer, list: ListChecks, play: PlayCircle, flag: Flag, ban: Ban, scroll: ScrollText,
  phone: Smartphone,
};

export default function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const C = map[name] ?? Layers;
  return <C className={className} aria-hidden="true" />;
}
