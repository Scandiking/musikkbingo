import { useEffect, useRef } from 'react';

interface Props {
  slot: string;
  format?: string;
  className?: string;
}

export default function AdUnit({ slot, format = 'auto', className = '' }: Props) {
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('print').matches) return;
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // Ad blocker or script not loaded
    }
  }, []);

  return (
    <div className={`ad-unit ${className}`.trim()}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
