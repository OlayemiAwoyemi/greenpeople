import { useState, useEffect, useRef, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark, faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { Link, useLocation } from "react-router-dom";
import greenLogo from "@/assets/green-logo.png";

type NavLink = { label: string; href: string; isRoute?: boolean; hint?: string };
type NavGroup = { label: string; links: NavLink[] } | { label: string; href: string; isRoute?: boolean };

const navGroups: NavGroup[] = [
  {
    label: "Elections 2027",
    links: [
      { label: "Know Your Candidates", href: "/kyc", isRoute: true, hint: "Every race, every candidate" },
      { label: "President", href: "/kyc/president", isRoute: true },
      { label: "Governor", href: "/kyc/governor", isRoute: true },
      { label: "Senate", href: "/kyc/senate", isRoute: true },
      { label: "House of Reps", href: "/kyc/reps", isRoute: true },
      { label: "State Assembly", href: "/kyc/assembly", isRoute: true },
      { label: "Election Matters", href: "/election-matters", isRoute: true, hint: "Our show on the issues" },
    ],
  },
  { label: "Parties", href: "/parties", isRoute: true },
  { label: "Updates", href: "/updates", isRoute: true },
  {
    label: "About",
    links: [
      { label: "Why now", href: "#why-now" },
      { label: "Our mission", href: "#mission" },
      { label: "Values", href: "#values" },
      { label: "Ladder", href: "/ranks", isRoute: true },
      { label: "Finance", href: "/finance", isRoute: true },
    ],
  },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setOpenGroup(null); setMobileOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!openGroup) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !navRef.current?.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [openGroup]);

  const anchorHref = (h: string) => (isHomePage ? h : `/${h}`);
  const renderLink = (l: NavLink, cls: string, onClick?: () => void, children?: ReactNode) => l.isRoute
    ? <Link key={l.href} to={l.href} onClick={onClick} className={cls}>{children ?? l.label}</Link>
    : <a key={l.href} href={anchorHref(l.href)} onClick={onClick} className={cls}>{children ?? l.label}</a>;
  const joinHref = isHomePage ? "#join" : "/#join";
  const linkCls = "text-sm font-semibold text-foreground/80 hover:text-foreground px-3 py-2 rounded-full hover:bg-white/60 transition-colors whitespace-nowrap";

  return (
    <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3">
      <nav ref={navRef} aria-label="Main" className={`glass !rounded-full mx-auto max-w-6xl flex items-center justify-between transition-all duration-300 ${scrolled ? "h-14 px-3 md:px-4" : "h-16 px-4 md:px-6"}`}>
        <Link to="/" className="flex items-center gap-2 min-h-11">
          <img src={greenLogo} alt="" width={32} height={32} className={`rounded-full transition-all ${scrolled ? "w-7 h-7" : "w-8 h-8"}`} />
          <span className="font-bold text-[15px] tracking-tight text-foreground whitespace-nowrap">Green People</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {navGroups.map((g) => "links" in g ? (
            <div key={g.label} className="relative">
              <button type="button" aria-expanded={openGroup === g.label} aria-haspopup="true"
                onClick={() => setOpenGroup(openGroup === g.label ? null : g.label)} className={`${linkCls} inline-flex items-center gap-1.5`}>
                {g.label} <FontAwesomeIcon icon={faChevronDown} className={`w-2.5 h-2.5 transition-transform ${openGroup === g.label ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openGroup === g.label && (
                  <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                    className="absolute left-0 top-full mt-2 w-64 glass p-2 flex flex-col">
                    {g.links.map((l) => renderLink(l, "px-3 py-2 rounded-xl hover:bg-white/70", () => setOpenGroup(null),
                      <><span className="block text-sm font-semibold text-foreground">{l.label}</span>{l.hint && <span className="block text-[12px] text-foreground/60">{l.hint}</span>}</>))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : renderLink(g, linkCls))}
        </div>

        <a href={joinHref} className="hidden lg:inline-flex btn-primary !min-h-10 !px-5 !text-sm">Join the movement</a>

        <button onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}
          className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-foreground hover:bg-white/60">
          <FontAwesomeIcon icon={mobileOpen ? faXmark : faBars} className="w-5 h-5" />
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="lg:hidden glass mx-auto max-w-6xl mt-2 p-3 max-h-[75vh] overflow-y-auto">
            <div className="flex flex-col">
              {navGroups.map((g) => "links" in g ? (
                <div key={g.label} className="mt-1">
                  <p className="eyebrow px-4 pt-2 pb-1">{g.label}</p>
                  {g.links.map((l) => renderLink(l, "block text-foreground text-base font-semibold px-4 py-2.5 rounded-2xl hover:bg-white/70", () => setMobileOpen(false)))}
                </div>
              ) : renderLink(g, "text-foreground text-base font-semibold px-4 py-3 rounded-2xl hover:bg-white/70", () => setMobileOpen(false)))}
              <a href={joinHref} onClick={() => setMobileOpen(false)} className="btn-primary mt-2">Join the movement</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
