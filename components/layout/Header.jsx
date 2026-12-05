"use client";

import { Suspense, useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./header.module.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function isRouteActive(pathname, href) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopNavLinks({ pathname }) {
  return (
    <ul className={styles.navList}>
      {NAV_LINKS.map((item) => {
        const active = isRouteActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function DesktopNavWithPath() {
  const pathname = usePathname();
  return <DesktopNavLinks pathname={pathname} />;
}

function MobileNavLinks({ pathname, onNavigate }) {
  return (
    <ul className={styles.mobileNavList}>
      {NAV_LINKS.map((item) => {
        const active = isRouteActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              className={`${styles.mobileNavLink} ${active ? styles.mobileNavLinkActive : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span>{item.label}</span>
              {active && <span className={styles.mobileActiveDot} aria-hidden="true" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function MobileNavWithPath({ onNavigate }) {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      onNavigate();
    }
  }, [pathname, onNavigate]);

  return <MobileNavLinks pathname={pathname} onNavigate={onNavigate} />;
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileDrawerId = useId();

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const toggleMenu = useCallback(() => setIsMenuOpen((prev) => !prev), []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.headerScrolled : ""} ${
        isMenuOpen ? styles.headerMenuOpen : ""
      }`}
    >
      <div className={styles.container}>
        <Link
          href="/"
          className={styles.logoLink}
          aria-label="Lakshya Travels Home"
          onClick={closeMenu}
        >
          <Image
            src="/logo.png"
            alt="Lakshya Travels"
            width={144}
            height={48}
            loading="eager"
            className={styles.logoImage}
          />
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <Suspense fallback={<DesktopNavLinks pathname="" />}>
            <DesktopNavWithPath />
          </Suspense>
        </nav>

        <div className={styles.actions}>
          <Link href="/contact" className={`${styles.ctaButton} ${styles.desktopCta}`}>
            Plan a Trip
          </Link>

          <button
            type="button"
            className={`${styles.menuButton} ${isMenuOpen ? styles.menuButtonOpen : ""}`}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls={mobileDrawerId}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className={styles.hamburger} aria-hidden="true">
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
            </span>
          </button>
        </div>
      </div>

      <div
        className={`${styles.mobileBackdrop} ${isMenuOpen ? styles.mobileBackdropOpen : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <div
        id={mobileDrawerId}
        className={`${styles.mobileDrawer} ${isMenuOpen ? styles.mobileDrawerOpen : ""}`}
        aria-hidden={!isMenuOpen}
      >
        <nav aria-label="Mobile navigation">
          <Suspense fallback={<MobileNavLinks pathname="" onNavigate={closeMenu} />}>
            <MobileNavWithPath onNavigate={closeMenu} />
          </Suspense>
        </nav>

        <div className={styles.mobileFooter}>
          <p className={styles.mobileTagline}>Explore curated journeys with Lakshya Travels</p>
          <Link
            href="/contact"
            className={`${styles.ctaButton} ${styles.mobileCtaButton}`}
            onClick={closeMenu}
          >
            Plan a Trip
          </Link>
        </div>
      </div>
    </header>
  );
}
