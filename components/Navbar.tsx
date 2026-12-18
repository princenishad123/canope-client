"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lilita_One } from "next/font/google";
import { ArrowRight, CalendarDays, LogOut, Menu, ShoppingCart, User, X } from "lucide-react";
import useSWR from "swr";
import CartDrawer from "@/components/ui/CartDrawer";
import { useCart } from "@/lib/cart";
import { fetcher } from "@/lib/fetcher";
import { httpRequest } from "@/lib/httpRequest";

const lilita = Lilita_One({ subsets: ["latin"], weight: "400" });

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Harvest Info", href: "/harvest" },
  { label: "Manage Subscription", href: "/subscription" },
];

const PRODUCT_HREF = "/product/high-polyphenol-extra-virgin-olive-oil";
const SIGN_IN_HREF = "/sign-in";
const LOGOUT_URL = `${process.env.NEXT_PUBLIC_API_URL ?? ""}/auth/logout`;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

type Profile = { name: string; email: string; avatar?: string | null; createdAt?: string };

// Avatar image; na ho ya load fail ho to naam ka pehla letter
function Avatar({ user, className }: { user: Profile; className: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (user.avatar && user.avatar !== failedSrc) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={user.avatar} alt="" referrerPolicy="no-referrer" onError={() => setFailedSrc(user.avatar!)} className={`rounded-full object-cover ${className}`} />
    );
  }

  return (
    <span aria-hidden className={`grid place-items-center rounded-full bg-amber-300 font-extrabold text-[#0b2a66] ${className}`}>
      {user.name?.trim().charAt(0).toUpperCase() || "U"}
    </span>
  );
}

export default function Navbar() {
  // Ek time par sirf ek panel khulta hai
  const [panel, setPanel] = useState<"menu" | "profile" | "cart" | null>(null);
  const [hidden, setHidden] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const lastY = useRef(0);

  const items = useCart() ?? [];
  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const { data, isLoading, error, mutate } = useSWR("/auth/profile", fetcher, {
    shouldRetryOnError: false,
    revalidateIfStale: false,
    revalidateOnFocus: false,
  });

  // fetcher JSON body de ya axios response, dono chalenge
  const user: Profile | null = error ? null : (data?.data?.data ?? data?.data ?? null);

  const close = () => setPanel(null);

  const logout = async () => {
    setLoggingOut(true);
    setLogoutError("");
    try {
      const data = await httpRequest.post("/auth/logout",{})
      if (!data) throw new Error();
      await mutate(null, { revalidate: false });
      close();
    } catch {
      setLogoutError("failed to logout");
    } finally {
      setLoggingOut(false);
    }
  };

  // Scroll down par hide, scroll up par show
  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0);
      if (Math.abs(y - lastY.current) < 6) return;
      setHidden(y > lastY.current && y > 100);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Panel khula ho to page scroll lock aur Escape se close
  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  return (
    <>
      <header
        onFocus={() => setHidden(false)}
        className={`fixed inset-x-2 top-2 z-40 mx-auto flex h-[60px] max-w-[1750px] items-center justify-between rounded-2xl bg-[#0160fd] px-3 text-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-out motion-reduce:transition-none md:inset-x-[4%] md:top-[18px] md:h-[72px] md:rounded-[22px] md:px-6 ${
          hidden ? "-translate-y-[calc(100%+20px)]" : "translate-y-0"
        }`}
      >
        <button onClick={() => setPanel("menu")} aria-label="Open menu" aria-expanded={panel === "menu"} className="p-1">
          <Menu className="h-6 w-6 md:h-7 md:w-7" strokeWidth={3} />
        </button>

        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <Image src="/canope-logo.png" alt="Canope" width={192} height={38} priority className="h-auto w-[90px] sm:w-28 md:w-36" />
        </Link>

        <div className="flex items-center gap-1.5 md:gap-3">
          <Link href={PRODUCT_HREF} className="hidden items-center gap-1 whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-[#0160fd] transition-transform hover:scale-105 sm:flex md:py-3">
            SHOP NOW <ArrowRight className="h-4 w-4" strokeWidth={3} />
          </Link>
          <button onClick={() => setPanel("cart")} aria-label={`Cart, ${cartCount} items`} aria-haspopup="dialog" className="relative grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:h-11 md:w-11">
            <ShoppingCart className="h-5 w-5 md:h-[22px] md:w-[22px]" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber-300 px-1 text-xs font-bold text-[#0b2a66]">
                {cartCount}
              </span>
            )}
          </button>

          {isLoading ? (
            <span role="status" aria-label="Loading profile" className="h-10 w-10 animate-pulse rounded-full bg-white/30 md:h-11 md:w-11" />
          ) : user ? (
            <button onClick={() => setPanel("profile")} aria-label="Open profile" aria-haspopup="dialog" className="rounded-full ring-2 ring-white/70 transition-transform hover:scale-105">
              <Avatar user={user} className="h-10 w-10 text-lg md:h-11 md:w-11" />
            </button>
          ) : (
            <Link href={SIGN_IN_HREF} aria-label="Sign in" className="flex h-10 min-w-10 items-center justify-center gap-2 rounded-full border border-white/60 text-sm font-bold hover:bg-white/10 md:h-11 md:min-w-11 lg:px-4">
              <User className="h-5 w-5" />
              <span className="hidden whitespace-nowrap lg:inline">Sign in</span>
            </Link>
          )}
        </div>
      </header>

      {/* Menu aur cart ka overlay */}
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-slate-950/40 transition-all duration-300 ${panel ? "visible opacity-100" : "invisible opacity-0"}`}
      />

      <CartDrawer open={panel === "cart"} items={items} onClose={close} titleClass={lilita.className} />

      {panel === "profile" && user && (
        <div onClick={close} className="fixed inset-0 z-50 grid place-items-center p-4">
          <div role="dialog" aria-modal="true" aria-labelledby="profile-name" onClick={(e) => e.stopPropagation()} className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-[28px] bg-white p-8 text-center text-slate-900 shadow-2xl sm:p-10">
            <button autoFocus onClick={close} aria-label="Close profile" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-blue-50 text-[#0160fd]">
              <X className="h-5 w-5" strokeWidth={3} />
            </button>
            <Avatar user={user} className="mx-auto h-32 w-32 text-5xl ring-4 ring-blue-100" />
            <h2 id="profile-name" className={`${lilita.className} mt-5 break-words text-3xl text-[#0160fd]`}>{user.name}</h2>
            <p className="mt-1 break-all text-slate-600">{user.email}</p>
            {user.createdAt && (
              <p className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-blue-50 p-4 text-sm font-semibold text-slate-700">
                <CalendarDays className="h-5 w-5 text-[#0160fd]" /> Joined on {formatDate(user.createdAt)}
              </p>
            )}
            <button onClick={logout} disabled={loggingOut} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-red-200 py-3.5 font-extrabold text-red-600 hover:bg-red-50 disabled:opacity-60">
              <LogOut className="h-5 w-5" /> {loggingOut ? "Logging out..." : "Logout"}
            </button>
            {logoutError && <p role="alert" className="mt-3 text-sm text-red-600">{logoutError}</p>}
          </div>
        </div>
      )}

      <aside
        aria-label="Menu"
        className={`fixed left-0 top-0 z-50 flex h-dvh w-[88vw] max-w-[475px] flex-col overflow-y-auto bg-gradient-to-b from-white to-slate-100 p-6 text-slate-900 transition-all duration-500 ease-out [scrollbar-width:none] motion-reduce:transition-none sm:px-10 sm:py-[clamp(1.25rem,4dvh,2.5rem)] [&::-webkit-scrollbar]:hidden ${
          panel === "menu" ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-blue-100 pb-[clamp(0.75rem,3dvh,1.75rem)]">
          <h2 className={`${lilita.className} text-3xl text-[#0160fd]`}>MENU</h2>
          <button onClick={close} aria-label="Close menu" className="grid h-12 w-12 place-items-center rounded-full border border-blue-200 bg-blue-50 text-[#0160fd] transition-transform hover:rotate-90">
            <X className="h-6 w-6" strokeWidth={3} />
          </button>
        </div>
        <nav className="my-[clamp(0.5rem,3dvh,2.5rem)]">
          {LINKS.map(({ label, href }) => (
            <Link key={href} href={href} onClick={close} className="group flex items-center justify-between gap-4 border-b border-blue-100 py-[clamp(0.75rem,2.8dvh,1.75rem)] text-lg font-semibold tracking-wide transition-all hover:pl-2 hover:text-[#0160fd] sm:text-[22px]">
              {label}
              <ArrowRight className="h-5 w-5 shrink-0 -translate-x-3 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" strokeWidth={1.5} />
            </Link>
          ))}
        </nav>
        <Link href={PRODUCT_HREF} onClick={close} className="mt-auto flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0160fd] py-4 font-extrabold text-white">
          SHOP NOW <ArrowRight className="h-5 w-5" strokeWidth={3} />
        </Link>
      </aside>
    </>
  );
}