import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Resilient editorial photo container following the Zero-Broken-Image Policy.
 */
export function PhotoFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-[#EFF6FF] to-slate-100 flex flex-col items-center justify-center p-4 text-center text-[#1E3A8A]/70 ${className}`}
      >
        <ImageIcon className="w-7 h-7 mb-1.5" aria-hidden="true" />
        <span className="text-xs font-semibold line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
