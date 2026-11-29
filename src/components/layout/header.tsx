"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
} from "@/components/navigation/drawer";
import { NAV_ITEMS } from "@/lib/content";
import { mergeClasses } from "@/lib/utils";
import ThemeSwitcher from "@/components/general/theme-switcher";

const Logo = () => (
  <a href="#hero" className="group inline-flex items-center gap-2">
    <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-brand font-display text-title-md text-on-brand shadow-sm transition-transform duration-state-change group-hover:scale-105">
      Q
    </span>
    <span className="font-display text-title-lg text-ink">{"< Lewis.Dev />"}</span>
  </a>
);

/** Highlights the nav pill of the section currently in view. */
const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return active;
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection(NAV_ITEMS.map((i) => i.href.slice(1)));

  // close the drawer when the viewport grows past the mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setIsOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Logo />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-line bg-chip p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={mergeClasses(
                  "rounded-full px-4 py-1.5 font-body text-label-md transition-colors duration-state-change",
                  isActive
                    ? "bg-brand text-on-brand"
                    : "text-ink-variant hover:text-brand-text"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center justify-center rounded bg-brand px-4 py-2 font-body text-label-md text-on-brand shadow-sm transition-colors duration-state-change hover:bg-brand-hover sm:inline-flex"
          >
            Contact Me
          </a>
          <ThemeSwitcher />

          <Drawer open={isOpen} onOpenChange={setIsOpen}>
            <DrawerTrigger
              aria-label="Open menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors duration-state-change hover:border-brand md:hidden"
            >
              <Menu className="h-5 w-5" />
            </DrawerTrigger>
            <DrawerContent>
              <div className="flex items-center justify-between border-b border-line bg-card p-4">
                <Logo />
                <DrawerClose
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink"
                >
                  <X className="h-5 w-5" />
                </DrawerClose>
              </div>
              <ul className="flex list-none flex-col gap-2 bg-card p-4">
                {[...NAV_ITEMS, { label: "Contact", href: "#contact" }].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block rounded-md border border-line bg-tile px-4 py-3 font-title text-title-md text-ink transition-colors duration-state-change hover:border-brand"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  );
};

export default Header;
