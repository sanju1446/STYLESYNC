"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, Shirt, Layers, User, LogOut, Sparkles } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/wardrobe", label: "Wardrobe Room", icon: Shirt },
  { href: "/closet", label: "Closet", icon: Layers },
  { href: "/profile", label: "Profile", icon: User }
];

export default function NavBar() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:justify-between md:border-r md:border-ink-900/10 dark:border-ivory-100/10 md:py-8 md:px-5">
        <div>
          <div className="mb-10 flex items-center gap-2 px-2">
            <Sparkles size={20} className="text-brass-500 dark:text-brass-400" />
            <span className="font-display text-lg tracking-wide">AI Wardrobe</span>
          </div>
          <nav className="flex flex-col gap-1">
            {LINKS.map(({ href, label, icon: Icon }) => {
              const active = pathname?.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-sm transition-colors ${
                    active
                      ? "bg-brass-400/15 text-brass-600 dark:text-brass-300 font-medium"
                      : "text-ink-600 dark:text-ivory-100/70 hover:text-ink-900 dark:hover:text-ivory-100"
                  }`}
                >
                  <Icon size={17} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex flex-col gap-3 px-2">
          <ThemeToggle />
          <button
            onClick={logout}
            className="flex items-center gap-3 rounded-full px-4 py-2.5 text-sm text-ink-600 dark:text-ivory-100/70 hover:text-ink-900 dark:hover:text-ivory-100 transition-colors"
          >
            <LogOut size={17} /> Log out
          </button>
        </div>
      </aside>

      {/* Mobile top bar (branding + theme) */}
      <div className="flex md:hidden items-center justify-between border-b border-ink-900/10 dark:border-ivory-100/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-brass-500 dark:text-brass-400" />
          <span className="font-display text-base">AI Wardrobe</span>
        </div>
        <ThemeToggle compact />
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden items-center justify-around border-t border-ink-900/10 dark:border-ivory-100/10 bg-ivory-50/95 dark:bg-charcoal-950/95 backdrop-blur px-2 py-2">
        {LINKS.map(({ href, label, icon: Icon }) => {
          const active = pathname?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 text-[11px] ${
                active ? "text-brass-600 dark:text-brass-300" : "text-ink-600 dark:text-ivory-100/60"
              }`}
            >
              <Icon size={19} />
              {label.split(" ")[0]}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
