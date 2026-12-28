"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/content";

// 24x24 outline icons, keyed by the nav item's href
const icons: Record<string, string> = {
  "/": "M3.5 10.5 12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5h-4.5V14h-5v6.5H5A1.5 1.5 0 0 1 3.5 19Z",
  "/about": "M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5a7.5 7.5 0 0 1 15 0",
  "/work": "M5 7.5h14A1.5 1.5 0 0 1 20.5 9v9.5A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5V9A1.5 1.5 0 0 1 5 7.5ZM8.5 7.5V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5v2M3.5 12.5h17",
  "/services": "M12 3.5 20.5 8 12 12.5 3.5 8ZM3.5 12 12 16.5l8.5-4.5M3.5 16l8.5 4.5 8.5-4.5",
  "/contact": "M20.5 11.5a8 8 0 0 1-8.5 8 9 9 0 0 1-3.5-.7L3.5 20.5l1.6-4.3a7.6 7.6 0 0 1-1.6-4.7 8 8 0 0 1 8.5-8 8 8 0 0 1 8.5 8Z",
};

// Bottom tab bar for phones and tablets; hidden from lg up, where the navbar shows its links.
export default function TabBar() {
  const pathname = usePathname();
  const active = nav.findIndex((n) => (n.href === "/" ? pathname === "/" : pathname.startsWith(n.href)));

  return (
    <nav
      aria-label="Tab bar"
      className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <div className="relative mx-auto max-w-md rounded-[1.75rem] border border-line bg-bg/90 p-1.5 shadow-[0_16px_40px_-12px_rgba(13,14,16,0.35)] backdrop-blur-xl">
        {/* pill that slides to the active tab */}
        {active >= 0 && (
          <span
            aria-hidden
            className="absolute inset-y-1.5 left-1.5 rounded-[1.35rem] bg-soft transition-transform duration-500 ease-out motion-reduce:transition-none"
            style={{ width: `calc((100% - 0.75rem) / ${nav.length})`, transform: `translateX(${active * 100}%)` }}
          />
        )}
        <ul className="relative flex">
          {nav.map((n, i) => (
            <li key={n.href} className="min-w-0 flex-1">
              <Link
                href={n.href}
                aria-current={i === active ? "page" : undefined}
                className={`flex h-14 flex-col items-center justify-center gap-1 rounded-[1.35rem] text-xs transition-[color,transform] duration-300 active:scale-95 ${
                  i === active ? "font-medium text-fg" : "text-muted"
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[22px] w-[22px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={i === active ? 2 : 1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d={icons[n.href]} />
                </svg>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
