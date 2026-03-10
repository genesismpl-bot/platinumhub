"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

const nav = [
  { href: "/", label: "Dashboard", icon: "⚡" },
  { href: "/calendar", label: "Calendar", icon: "📅" },
  { href: "/products", label: "Products", icon: "📦" },
  { href: "/generate", label: "Generate", icon: "✨" },
  { href: "/library", label: "Library", icon: "📚" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    // Don't redirect if we're already on the onboarding page
    if (pathname === "/onboarding") {
      setChecked(true);
      return;
    }

    fetch("/api/onboarding")
      .then((r) => r.json())
      .then((data) => {
        if (!data.completed) {
          router.push("/onboarding");
        }
        setChecked(true);
      })
      .catch(() => {
        // If API fails (e.g., no DB yet), just show the app
        setChecked(true);
      });
  }, [pathname, router]);

  // Show nothing while checking onboarding
  if (!checked) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <p className="text-gray-600 text-sm">Loading...</p>
      </div>
    );
  }

  // Onboarding page renders without sidebar
  if (pathname === "/onboarding") {
    return <>{children}</>;
  }

  return (
    <div className="flex">
      {/* Sidebar */}
      <aside className="w-56 bg-gray-900 border-r border-gray-800 flex flex-col fixed h-screen">
        <div className="p-4 border-b border-gray-800">
          <h1 className="text-lg font-bold text-white">Post Generator</h1>
          <p className="text-xs text-gray-500 mt-0.5">$50/Day System</p>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {nav.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "text-white bg-gray-800"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                <span>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-gray-800 text-xs text-gray-600">
          v2.0.0
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-56 flex-1 p-6">{children}</main>
    </div>
  );
}
