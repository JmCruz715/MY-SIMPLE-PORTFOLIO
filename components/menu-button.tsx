"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronRight } from "lucide-react";

interface MenuItem {
  title: string;
  description: string;
  href: string;
}

interface MenuFolder {
  name: string;
  items: MenuItem[];
  isPremium?: boolean;
}

const menuData: MenuFolder[] = [
  {
    name: "SOCIALS",
    items: [
      { title: "GITHUB", description: "View my repositories", href: "https://github.com" },
      { title: "DISCORD", description: "Join my server", href: "https://discord.com" },
      { title: "TELEGRAM", description: "Message me", href: "https://telegram.org" },
    ],
  },
  {
    name: "PROJECTS",
    items: [
      { title: "PORTFOLIO", description: "This website", href: "#" },
      { title: "COMING SOON", description: "More projects", href: "#" },
    ],
  },
  {
    name: "PREMIUM",
    isPremium: true,
    items: [],
  },
];

export function MenuButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [openFolders, setOpenFolders] = useState<Set<string>>(new Set());
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleFolder = (name: string) => {
    const newOpenFolders = new Set(openFolders);
    if (newOpenFolders.has(name)) {
      newOpenFolders.delete(name);
    } else {
      newOpenFolders.add(name);
    }
    setOpenFolders(newOpenFolders);
  };

  return (
    <div ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed top-6 right-6 bg-transparent border-none w-11 h-11 cursor-pointer flex flex-col items-center justify-center gap-[5px] z-[101] animate-fade-rotate hover:scale-110 transition-transform duration-300 ${isOpen ? "active" : ""}`}
        style={{ animationDelay: "0.4s" }}
      >
        <span
          className={`w-6 h-0.5 bg-[var(--foreground)] rounded transition-all duration-300 ${isOpen ? "translate-y-[7px] rotate-45" : ""}`}
        />
        <span
          className={`w-6 h-0.5 bg-[var(--foreground)] rounded transition-all duration-300 ${isOpen ? "opacity-0 scale-x-0" : ""}`}
        />
        <span
          className={`w-6 h-0.5 bg-[var(--foreground)] rounded transition-all duration-300 ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
        />
      </button>

      <div
        className={`fixed top-[78px] right-6 w-[280px] bg-[var(--background)] border border-[var(--border)] rounded-2xl p-1.5 shadow-lg z-[100] transition-all duration-200 ${
          isOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1.5"
        }`}
      >
        {menuData.map((folder, index) => (
          <div key={folder.name}>
            <div className={`rounded-xl overflow-hidden mb-1 ${openFolders.has(folder.name) ? "open" : ""}`}>
              <div
                onClick={() => !folder.isPremium && toggleFolder(folder.name)}
                className="py-3 px-4 cursor-pointer flex items-center justify-between rounded-xl bg-transparent hover:bg-[var(--menu-hover)] transition-colors"
              >
                <span
                  className={`text-xs font-bold tracking-wider uppercase ${
                    folder.isPremium
                      ? "bg-gradient-to-r from-[#f7971e] to-[#ffd200] bg-clip-text text-transparent"
                      : "text-[var(--foreground)]"
                  }`}
                >
                  {folder.name}
                </span>
                <div className="flex items-center gap-2">
                  {!folder.isPremium && (
                    <>
                      <span className="text-[10px] font-semibold text-[var(--muted)] bg-[var(--border)] py-0.5 px-2 rounded-full">
                        {folder.items.length}
                      </span>
                      <ChevronRight
                        className={`w-4 h-4 text-[var(--muted)] transition-transform duration-200 ${
                          openFolders.has(folder.name) ? "rotate-90 text-[var(--accent)]" : ""
                        }`}
                      />
                    </>
                  )}
                </div>
              </div>

              {!folder.isPremium && (
                <div
                  className={`overflow-hidden transition-all duration-300 px-1 ${
                    openFolders.has(folder.name) ? "max-h-[700px] pb-1" : "max-h-0"
                  }`}
                >
                  {folder.items.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block py-2.5 px-3.5 rounded-lg hover:bg-[var(--menu-hover)] transition-colors mb-0.5"
                    >
                      <div className="text-xs font-bold text-[var(--foreground)] mb-0.5 tracking-wider uppercase">
                        {item.title}
                      </div>
                      <div className="text-[10.5px] text-[var(--muted)] font-normal">
                        {item.description}
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
            {index < menuData.length - 1 && <div className="h-px bg-[var(--border)] my-1" />}
          </div>
        ))}
      </div>
    </div>
  );
}
