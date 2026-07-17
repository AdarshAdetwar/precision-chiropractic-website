import { useState, useEffect, useRef, useCallback, KeyboardEvent } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import Logo from "../brand/Logo";
import { CONTACT } from "../../config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;

// Hover close delay — keeps the menu open long enough for the cursor to
// travel from the trigger to the panel without a fragile hairline gap.
const CLOSE_DELAY_MS = 160;

const navLinks: NavItem[] = [
  { label: "Home", path: "/" },
  {
    label: "About",
    path: "/about",
    children: [
      { label: "About the Clinic", path: "/about" },
      { label: "Meet Dr. Utkarsh V. Aknurwar", path: "/doctors/dr-utkarsh-aknurwar" },
      { label: "Meet Dr. Dharmanshi R. Soni", path: "/doctors/dr-dharmanshi-soni" },
      { label: "Our Team", path: "/team" },
    ],
  },
  {
    label: "Services",
    path: "/services",
    children: [
      { label: "Services (Overview)", path: "/services" },
      { label: "Chiropractic Care", path: "/services/chiropractic-care" },
      { label: "Pain Management", path: "/services/pain-management" },
      { label: "Rehabilitation", path: "/services/rehabilitation" },
      { label: "Manual Therapy", path: "/services/manual-therapy" },
      { label: "Assessment", path: "/services/assessment" },
    ],
  },
  {
    label: "Conditions",
    path: "/conditions",
    children: [
      { label: "Conditions Overview", path: "/conditions" },
      { label: "Chiropractic Conditions", path: "/conditions/chiropractic" },
      { label: "Osteopathy Conditions", path: "/conditions/osteopathy" },
    ],
  },
  {
    label: "Patient Resources",
    children: [
      { label: "Blog", path: "/patient-resources/blog" },
      { label: "FAQ", path: "/patient-resources/faq" },
      { label: "First Visit Guide", path: "/patient-resources/first-visit" },
    ],
  },
  { label: "Contact", path: "/contact" },
];

interface NavChild {
  label: string;
  path: string;
}
interface NavItem {
  label: string;
  path?: string;
  children?: NavChild[];
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (path?: string) => {
    if (!path) return false;
    return path === "/" ? pathname === "/" : pathname.startsWith(path);
  };

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (label: string) => {
      clearCloseTimer();
      setOpenDropdown(label);
    },
    [clearCloseTimer],
  );

  const scheduleClose = useCallback(
    (label: string) => {
      clearCloseTimer();
      closeTimer.current = setTimeout(() => {
        setOpenDropdown((current) => (current === label ? null : current));
      }, CLOSE_DELAY_MS);
    },
    [clearCloseTimer],
  );

  const onTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>, label: string) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openMenu(label);
      // Focus first item on next tick
      requestAnimationFrame(() => {
        const first = document.querySelector<HTMLAnchorElement>(
          `[data-menu="${label}"] a[role="menuitem"]`,
        );
        first?.focus();
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 md:gap-3 flex-shrink-0 h-full"
              aria-label="Precision Chiropractic & Spine Clinic – Home"
            >
              <Logo size={44} className="w-10 h-10 md:w-12 md:h-12 shrink-0" />
              <div className="flex flex-col justify-center leading-tight">
                <span className="text-primary-700 font-heading font-bold text-[13px] md:text-base tracking-tight">
                  Precision Chiropractic
                </span>
                <span className="text-neutral-500 text-[11px] md:text-xs font-medium tracking-wide hidden sm:block">
                  &amp; Spine Clinic
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => openMenu(link.label)}
                    onMouseLeave={() => scheduleClose(link.label)}
                    onFocus={() => openMenu(link.label)}
                    onBlur={(e) => {
                      // Close when focus leaves the group entirely
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        scheduleClose(link.label);
                      }
                    }}
                  >
                    <button
                      type="button"
                      aria-haspopup="menu"
                      aria-expanded={openDropdown === link.label}
                      onClick={() => setOpenDropdown((c) => (c === link.label ? null : link.label))}
                      onKeyDown={(e) => onTriggerKeyDown(e, link.label)}
                      className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
                        isActive(link.path)
                          ? "text-primary-600"
                          : "text-neutral-700 hover:text-primary-600"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          openDropdown === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Invisible hover bridge — eliminates the gap between
                        the trigger and the panel so the cursor can travel
                        diagonally without the menu snapping shut. */}
                    <div
                      aria-hidden="true"
                      className={`absolute left-0 right-0 top-full h-3 ${
                        openDropdown === link.label ? "" : "pointer-events-none"
                      }`}
                    />

                    <div
                      role="menu"
                      data-menu={link.label}
                      aria-label={link.label}
                      className={`absolute top-full left-0 mt-2 w-60 bg-white rounded-xl shadow-lg border border-neutral-100 py-2 transition-all duration-200 origin-top ${
                        openDropdown === link.label
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-1 pointer-events-none"
                      }`}
                    >
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          role="menuitem"
                          tabIndex={openDropdown === link.label ? 0 : -1}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2.5 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-700 focus-visible:bg-primary-50 focus-visible:text-primary-700 focus-visible:outline-none transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.path}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
                      isActive(link.path)
                        ? "text-primary-600"
                        : "text-neutral-700 hover:text-primary-600"
                    }`}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-2">
              <a
                href={`tel:${PHONE}`}
                className="hidden sm:flex btn-primary text-sm px-4 py-2.5 gap-1.5"
                aria-label={`Book appointment — call ${PHONE_DISPLAY}`}
              >
                <Phone size={15} aria-hidden="true" />
                Book Appointment
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2.5 rounded-lg text-neutral-700 hover:bg-neutral-100 transition-colors min-w-11 min-h-11 flex items-center justify-center"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? (
                  <X size={22} aria-hidden="true" />
                ) : (
                  <Menu size={22} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute top-16 left-0 right-0 bg-white shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto transition-transform duration-300 ${
            mobileOpen ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <nav className="px-4 py-4 space-y-1" aria-label="Mobile">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                    aria-expanded={openDropdown === link.label}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-neutral-800 font-medium hover:bg-primary-50 hover:text-primary-600 transition-colors min-h-11"
                  >
                    {link.label}
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={`transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openDropdown === link.label && (
                    <div className="ml-4 mt-1 space-y-1 border-l-2 border-primary-100 pl-3">
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-3 py-3 rounded-lg text-sm text-neutral-700 hover:text-primary-600 hover:bg-primary-50 transition-colors min-h-11"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`block px-4 py-3 rounded-xl font-medium transition-colors min-h-11 ${
                    isActive(link.path)
                      ? "bg-primary-50 text-primary-600"
                      : "text-neutral-800 hover:bg-primary-50 hover:text-primary-600"
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
          <div className="px-4 pb-6 pt-2 space-y-3">
            <a href={`tel:${PHONE}`} className="btn-primary w-full text-base py-3.5">
              <Phone size={18} aria-hidden="true" />
              Book Appointment — {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
