import {
  BedDouble,
  BookOpen,
  Building2,
  Compass,
  Cpu,
  HeartPulse,
  Microscope,
  MonitorPlay,
  Music2,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Camera,
} from "lucide-react";

const TONE_MAP = {
  navy: "from-[#071915] via-[#0c231e] to-[#1c4b40]",
  crimson: "from-[#431407] via-[#7c2d12] to-[#c2410c]",
  gold: "from-[#3b2906] via-[#713f12] to-[#a16207]",
  teal: "from-[#042f2e] via-[#115e59] to-[#0f766e]",
  slate: "from-[#14201c] via-[#1e322c] to-[#2d4a41]",
  indigo: "from-[#0f2922] via-[#1a4338] to-[#265f50]",
};

export type VisualTone = keyof typeof TONE_MAP;
export type VisualIconName =
  | "building"
  | "trophy"
  | "microscope"
  | "music"
  | "book"
  | "monitor"
  | "bed"
  | "heart"
  | "users"
  | "compass"
  | "cpu"
  | "sparkles"
  | "shield";

export function VisualIcon({
  name,
  className = "h-7 w-7",
}: {
  name: VisualIconName;
  className?: string;
}) {
  switch (name) {
    case "trophy":
      return <Trophy className={className} />;
    case "microscope":
      return <Microscope className={className} />;
    case "music":
      return <Music2 className={className} />;
    case "book":
      return <BookOpen className={className} />;
    case "monitor":
      return <MonitorPlay className={className} />;
    case "bed":
      return <BedDouble className={className} />;
    case "heart":
      return <HeartPulse className={className} />;
    case "users":
      return <Users className={className} />;
    case "compass":
      return <Compass className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "building":
    default:
      return <Building2 className={className} />;
  }
}

export function CampusVisual({
  title,
  subtitle,
  tone = "navy",
  iconName = "building",
  imageUrl,
  badge,
  className = "",
  showPlaceholderHint = true,
}: {
  title: string;
  subtitle?: string;
  tone?: VisualTone;
  iconName?: VisualIconName;
  imageUrl?: string;
  badge?: string;
  className?: string;
  showPlaceholderHint?: boolean;
}) {
  if (imageUrl) {
    return (
      <div className={`relative overflow-hidden bg-slate-900 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
        {badge && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-slate-900 shadow-sm">
            {badge}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br ${TONE_MAP[tone]} p-5 text-white ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-heritage-texture" />
      <div className="pointer-events-none absolute top-0 right-0 h-32 w-32 rounded-full bg-white/10 blur-2xl" />

      <div className="relative flex items-start justify-between gap-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/12 ring-1 ring-white/20 backdrop-blur-sm">
          <VisualIcon name={iconName} className="h-5 w-5 text-amber-300" />
        </div>
        {badge ? (
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white uppercase ring-1 ring-white/20 backdrop-blur-sm">
            {badge}
          </span>
        ) : showPlaceholderHint ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-medium text-white/80 ring-1 ring-white/10 backdrop-blur-sm">
            <Camera className="h-3 w-3" />
            Photo Slot
          </span>
        ) : null}
      </div>

      <div className="relative mt-auto pt-8">
        <p className="font-display text-base font-semibold leading-snug text-white sm:text-lg">
          {title}
        </p>
        {subtitle && (
          <p className="mt-1 line-clamp-2 text-xs text-white/75">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
