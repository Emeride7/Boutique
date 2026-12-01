import { useEffect, useState } from "react";
import { ShieldAlert } from "lucide-react";

interface SignImageProps {
  src: string;
  alt: string;
  code?: string;
  sizeClass?: string;
}

export function SignImage({ src, alt, code, sizeClass = "h-24 w-24" }: SignImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        className={`${sizeClass} flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-slate-100 p-2 text-center text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400`}
      >
        <ShieldAlert className="h-6 w-6" />
        {code && <span className="mt-1 font-mono text-[10px] font-semibold">{code}</span>}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} flex items-center justify-center rounded-lg bg-white p-1.5 dark:ring-1 dark:ring-slate-700`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
