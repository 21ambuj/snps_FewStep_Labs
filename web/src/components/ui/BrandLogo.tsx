import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  /** Drop the official school PNG in /public/images/logo.png and pass it here when ready */
  logoSrc?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  logoSrc,
}: BrandLogoProps) {
  const isLight = variant === "light";

  const frameSize =
    size === "sm"
      ? "h-10 w-10"
      : size === "lg"
        ? "h-14 w-14"
        : "h-11 w-11";

  const iconSize =
    size === "sm" ? "h-7 w-7" : size === "lg" ? "h-10 w-10" : "h-8 w-8";

  return (
    <div className="flex items-center gap-3 select-none">
      {logoSrc ? (
        <div
          className={`relative shrink-0 overflow-hidden rounded-xl bg-white p-1 shadow-sm ring-1 ${frameSize} ${
            isLight ? "ring-white/25" : "ring-slate-200"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="S.N. Public School emblem"
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <div
          className={`relative flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#450a0a] via-[#7f1d1d] to-[#b45309] shadow-md ring-1 ${frameSize} ${
            isLight ? "ring-amber-300/40" : "ring-navy-900/15"
          }`}
        >
          {/* subtle inner metallic rim */}
          <span className="pointer-events-none absolute inset-[2px] rounded-[10px] border border-amber-300/25" />

          <svg
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
            className={iconSize}
          >
            {/* outer shield */}
            <path
              d="M20 3.5L6.5 8.6V19.1C6.5 27.6 12.2 33.7 20 36.2C27.8 33.7 33.5 27.6 33.5 19.1V8.6L20 3.5Z"
              fill="rgba(255,255,255,0.06)"
              stroke="#F59E0B"
              strokeWidth="1.4"
            />
            {/* inner shield line */}
            <path
              d="M20 6.8L9.6 10.7V18.8C9.6 25.4 14 30.2 20 32.3C26 30.2 30.4 25.4 30.4 18.8V10.7L20 6.8Z"
              stroke="rgba(253,230,138,0.45)"
              strokeWidth="0.9"
            />
            {/* laurel accents */}
            <path
              d="M12.2 23.8C11.4 21.8 11.4 19.5 12.2 17.5M27.8 23.8C28.6 21.8 28.6 19.5 27.8 17.5"
              stroke="#FCD34D"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* open book */}
            <path
              d="M13.5 23.6C15.8 22.7 17.9 23.1 20 24.4C22.1 23.1 24.2 22.7 26.5 23.6V17.4C24.2 16.6 22.1 17 20 18.2C17.9 17 15.8 16.6 13.5 17.4V23.6Z"
              fill="rgba(255,255,255,0.92)"
            />
            <path
              d="M20 18.2V24.4"
              stroke="#991B1B"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* flame / lamp of knowledge */}
            <path
              d="M20 10.3C21.3 11.8 21.9 12.9 21.9 13.8C21.9 14.9 21 15.7 20 15.7C19 15.7 18.1 14.9 18.1 13.8C18.1 12.9 18.7 11.8 20 10.3Z"
              fill="#FBBF24"
            />
            {/* base ribbon bar */}
            <path
              d="M14.8 27.4H25.2"
              stroke="#FDE68A"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      <div className="leading-tight">
        <div
          className={`font-display font-bold tracking-tight ${
            size === "sm"
              ? "text-[15px] sm:text-base"
              : size === "lg"
                ? "text-xl"
                : "text-base sm:text-lg"
          } ${isLight ? "text-white" : "text-slate-900"}`}
        >
          S.N. Public School
        </div>
        <div
          className={`flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.09em] uppercase ${
            isLight ? "text-amber-300" : "text-crimson-700"
          }`}
        >
          <span>Mirzapur</span>
          <span aria-hidden="true" className={isLight ? "text-white/35" : "text-slate-300"}>
            •
          </span>
          <span className={isLight ? "text-slate-300" : "text-slate-500"}>
            CBSE • Est. 1998
          </span>
        </div>
      </div>
    </div>
  );
}
