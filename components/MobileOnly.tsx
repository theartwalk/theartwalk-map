"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Blocks mouse-and-keyboard desktops/laptops with a "open on your phone" screen.
// Phones and tablets (including iPads with a keyboard) pass through untouched.
// /admin is exempt so the admin panel still works on a laptop.
export default function MobileOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [blocked, setBlocked] = useState(false);
  const [url, setUrl] = useState("https://theartwalk-map.vercel.app");

  useEffect(() => {
    const check = () => {
      const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const noTouch = navigator.maxTouchPoints === 0;
      setBlocked(mouse && noTouch && window.innerWidth >= 900);
    };
    check();
    setUrl(window.location.origin);
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (pathname?.startsWith("/admin") || !blocked) return <>{children}</>;

  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=0&data=${encodeURIComponent(url)}`;

  return (
    <div className="mo-wrap">
      <style>{`
        .mo-wrap{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#F2F2EF;color:#141413;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,sans-serif;padding:24px;text-align:center}
        .mo-card{max-width:380px}
        .mo-eyebrow{font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;opacity:.5;margin-bottom:10px}
        .mo-title{font-family:'Bodoni Moda',serif;font-size:34px;line-height:1.1;letter-spacing:-0.02em;margin:0 0 12px}
        .mo-sub{font-size:16px;line-height:1.5;opacity:.6;margin:0 0 28px}
        .mo-qr{width:200px;height:200px;border-radius:16px;background:#fff;padding:12px;box-shadow:0 8px 32px rgba(0,0,0,.08)}
        .mo-hint{font-size:13px;opacity:.45;margin-top:16px}
        @media (prefers-color-scheme: dark){.mo-wrap{background:#141413;color:#F2F2EF}}
      `}</style>
      <div className="mo-card">
        <div className="mo-eyebrow">The Art Walk</div>
        <h1 className="mo-title">Made for your phone</h1>
        <p className="mo-sub">Exhibitions are best discovered on foot. Open this on your phone or iPad.</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mo-qr" src={qr} alt="QR code to open The Art Walk on your phone" />
        <div className="mo-hint">Scan with your camera</div>
      </div>
    </div>
  );
}
