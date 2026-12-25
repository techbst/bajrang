"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Globe2,
  LogIn,
  Mail,
  Minus,
  Menu,
  Plus,
  Phone,
  ShoppingBag,
  Trash2,
  ShoppingCart
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/common/brand-logo";
import { siteConfig } from "@/config/site";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet";
import { megaMenuConfig } from "./navigation-data";
import { MegaMenu } from "./mega-menu";
import { useCatalogueCartStore } from "@/stores/catalogue-cart-store";
import { useCartStore } from "@/stores/cart-store";
import { CartActions } from "@/components/catalogue/cart-actions";
import { ProductTypeBadge } from "@/components/catalogue/assembly-detail";
import { UserMenu } from "../common/loggedin";
import { logout } from "@/lib/api/auth";
import { notifyAfterNavigation } from "@/components/ui/sonner";
import { DEFAULT_SITE_SETTINGS } from "./site-settings";
export type SiteSettings = typeof DEFAULT_SITE_SETTINGS;
const navigationItemClass =
  "flex min-h-10 cursor-pointer items-center gap-1.5 rounded-md px-4 text-[15px] font-semibold whitespace-nowrap text-foreground focus-visible:outline-2 focus-visible:outline-primary aria-expanded:bg-slate-100 aria-expanded:text-primary";
const headerIconButtonClass =
  "grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm focus-visible:outline-2 focus-visible:outline-primary";

export function Header({
  isAuthenticated = false,
  user,
  settings = DEFAULT_SITE_SETTINGS
}: {
  isAuthenticated?: boolean;
  user?: { name: string; email: string };
  settings?: SiteSettings;
}) {
  const router = useRouter();
  const isHome = usePathname() === "/";
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isPinned, setIsPinned] = useState(false);
  const isCartOpen = useCartStore((state) => state.isCartOpen);
  const openCart = useCartStore((state) => state.openCart);
  const closeCart = useCartStore((state) => state.closeCart);
  const cartItemCount = useCatalogueCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );
  const menuRef = useRef<HTMLElement>(null);
  const topBarRef = useRef<HTMLDivElement>(null);
  const savedNavItems = settings.navItems.filter(
    (item) => item.name.toLowerCase() !== settings.productLabel.toLowerCase()
  );
  const productInsertIndex = Math.max(
    0,
    savedNavItems.findIndex((item) => item.name.toLowerCase() === "career")
  );
  const navItemsBeforeProducts = savedNavItems.slice(0, productInsertIndex);
  const navItemsAfterProducts = savedNavItems.slice(productInsertIndex);

  useEffect(() => {
    function updatePinned() {
      const topBar = topBarRef.current;
      if (topBar) setIsPinned(window.scrollY >= topBar.offsetHeight);
    }

    updatePinned();
    window.addEventListener("scroll", updatePinned, { passive: true });
    window.addEventListener("resize", updatePinned);
    return () => {
      window.removeEventListener("scroll", updatePinned);
      window.removeEventListener("resize", updatePinned);
    };
  }, []);

  function keepProductsOpen() {
    if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current);
    setOpenMenu("parts");
  }

  function delayProductsClose() {
    if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current);
    menuCloseTimer.current = setTimeout(() => setOpenMenu(null), 180);
  }

  async function handleLogout() {
    try {
      await logout();
    } catch {
      // End the local session even if the API is unavailable.
    } finally {
      document.cookie = "session=; Path=/; Max-Age=0; SameSite=Lax";
      document.cookie = "user_name=; Path=/; Max-Age=0; SameSite=Lax";
      document.cookie = "user_email=; Path=/; Max-Age=0; SameSite=Lax";
      notifyAfterNavigation("You’ve been signed out.");
      window.location.assign("/login");
    }
  }

  useEffect(() => {
    function closeOnOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    }

    document.addEventListener("mousedown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  return (
    <header
      ref={menuRef}
      data-store-header
      className="sticky top-[calc(-1*var(--store-top-bar-height))] z-40"
    >
      <Sheet
        open={isCartOpen}
        onOpenChange={(open) => (open ? openCart() : closeCart())}
      >
        <div>
          <div
            ref={topBarRef}
            className="mx-auto max-w-[1920px] text-slate-100"
          >
            <div className={`pb-(--store-header-padding) container flex items-center justify-between gap-2 ${isPinned ? "py-0" : "pt-2 pb-2"}`}>

              <p className="flex min-w-0 items-center gap-2 text-xs font-semibold !mb-0">
                <Globe2
                  aria-hidden="true"
                  // className="size-3.5 shrink-0 text-blue-300"
                  className={`size-3.5 shrink-0 ${isHome ? "text-blue-300" : "text-primary"}`}
                />
                <span className={`${isHome ? "text-white" : "text-black"}`}>
                  {settings.wholesaleText}
                </span>
                <span
                  className={`hidden opacity-80 sm:inline ${isHome ? "text-white" : "text-black"}`}
                >
                  · Genuine Parts
                </span>
              </p>
              <div className="flex shrink-0 items-center gap-3 text-xs sm:gap-5">
                <a
                  href={`tel:${settings.phone.replace(/\s|-/g, "")}`}
                  aria-label="Call +91 971-8346-347"
                  className={`inline-flex items-center gap-1.5 ${isHome ? "text-white" : "text-black"}`}
                >
                  <Phone
                    aria-hidden="true"
                    className={`size-3.5 ${isHome ? "text-blue-300" : "text-primary"}`}
                  />
                  <span>{settings.phone}</span>
                </a>
                <a
                  href={`mailto:${settings.email}`}
                  aria-label="Email info@bajrangautoparts.com"
                  className={`inline-flex items-center gap-1.5 ${isHome ? "text-white" : "text-black"}`}
                >
                  <Mail
                    aria-hidden="true"
                    className={`size-3.5 ${isHome ? "text-blue-300" : "text-primary"}`}
                  />
                  <span>{settings.email}</span>
                </a>
              </div>
            </div>
          </div>
          <div className={`border-t border-slate-200 ${isPinned ? "shadow-xl" : ""}`}>
            <div
              className={`relative mx-auto flex h-(--store-nav-height) container items-center justify-between gap-3 bg-white px-3 py-2 sm:px-5 lg:px-3 ${isHome ? "" : "border-b border-slate-200"}`}
            >
              <div className="flex min-w-0 flex-col items-start">
                <Link
                  href="/"
                  className="flex min-w-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0760BC]"
                  aria-label={`${siteConfig.name} home`}
                >
                  <img
                    src={settings.logoUrl}
                    alt={siteConfig.name}
                    className="h-auto w-60 max-w-full sm:w-72 2xl:w-80"
                  />
                </Link>
              </div>
              <nav
                className="ml-auto hidden shrink-0 items-center gap-1 xl:flex"
                aria-label="Primary navigation"
              >
                {navItemsBeforeProducts.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className={navigationItemClass}
                  >
                    {item.name}
                  </Link>
                ))}
                <div
                  onMouseEnter={keepProductsOpen}
                  onMouseLeave={delayProductsClose}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenMenu(null);
                    }
                  }}
                >
                  <div>
                    <button
                      type="button"
                      aria-expanded={openMenu === "parts"}
                      onClick={() => router.push("/products")}
                      className={navigationItemClass}
                    >
                      {settings.productLabel}
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-3.5 transition ${openMenu === "parts" ? "rotate-180" : ""}`}
                      />
                    </button>
                    {openMenu === "parts" ? (
                      <MegaMenu
                        onNavigate={() => setOpenMenu(null)}
                        onMouseEnter={keepProductsOpen}
                        onMouseLeave={delayProductsClose}
                      />
                    ) : null}
                  </div>
                  <AnimatePresence>{null}</AnimatePresence>
                </div>
                {navItemsAfterProducts.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className={navigationItemClass}
                  >
                    {item.name}
                  </Link>
                ))}
                {isAuthenticated ? (
                  <UserMenu
                    user={user ?? { name: "My Account", email: "" }}
                    onLogout={handleLogout}
                  />
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setOpenMenu(null)}
                    className="site-action border-primary text-primary focus-visible:outline-primary flex h-[49px] items-center gap-3 rounded-md border bg-white px-5 py-2 text-left font-semibold transition hover:border-black hover:bg-black hover:text-white focus-visible:outline-2"
                  >
                    {settings.signInText}
                    <LogIn aria-hidden="true" className="size-4" />
                  </Link>
                )}

                {cartItemCount > 0 ? (
                  <button
                    type="button"
                    onClick={openCart}
                    aria-label={`Open cart with ${cartItemCount} ${cartItemCount === 1 ? "part" : "parts"}`}
                    className="bg-primary flex h-[49px] items-center rounded-md pr-5 pl-3"
                  >
                    <div className="relative flex size-9 items-center text-white">
                      <ShoppingCart
                        aria-hidden="true"
                        size={21}
                        strokeWidth={1.8}
                      />
                    </div>

                    <div className="flex flex-col">
                      <span className="text-sm leading-5 font-semibold text-white">
                        {settings.cartText}
                      </span>
                      <span className="text-left text-xs leading-4 text-white">
                        {cartItemCount} {cartItemCount === 1 ? "Part" : "Parts"}
                      </span>
                    </div>
                    <span className="absolute -top-2 -right-3 flex size-6 items-center justify-center rounded-full border-2 border-white bg-black text-[10px] font-bold text-white">
                      {cartItemCount}
                    </span>
                  </button>
                ) : null}
              </nav>
              <div className="shrink-0 xl:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <button
                      type="button"
                      aria-label="Open navigation"
                      className={headerIconButtonClass}
                    >
                      <Menu aria-hidden="true" className="size-[18px]" />
                    </button>
                  </SheetTrigger>
                  <SheetContent className="overflow-y-auto p-0">
                    <div className="p-6">
                      <SheetHeader>
                        <SheetTitle className="text-left text-xl">
                          BAJRANG<span className="text-[#0760BC]">.</span>
                        </SheetTitle>
                        <SheetDescription className="text-left">
                          Genuine parts. Global supply.
                        </SheetDescription>
                      </SheetHeader>
                      <MobileNavigation
                        isAuthenticated={isAuthenticated}
                        settings={settings}
                      />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </div>
        </div>
        <SheetContent className="w-full max-w-md overflow-y-auto p-0 font-sans">
          <CartDrawerContents
            isAuthenticated={isAuthenticated}
            closeCart={closeCart}
          />
        </SheetContent>
      </Sheet>
    </header>
  );
}

function CartDrawerContents({
  isAuthenticated,
  closeCart
}: {
  isAuthenticated: boolean;
  closeCart: () => void;
}) {
  const items = useCatalogueCartStore((state) => state.items);
  const setQuantity = useCatalogueCartStore((state) => state.setQuantity);
  const removeItem = useCatalogueCartStore((state) => state.removeItem);
  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);
  const clear = useCatalogueCartStore((state) => state.clear);

  return (
    <div className="flex h-full flex-col font-sans">
      <div className="border-b border-slate-200 px-5 py-5 pr-14 sm:px-6">
        <SheetHeader>
          <SheetTitle className="text-left text-xl font-bold tracking-tight text-slate-950">
            Cart <span className="text-primary">({items.length})</span>
          </SheetTitle>
          <SheetDescription className="text-left text-sm text-slate-500">
            Your selected parts and quantities.
          </SheetDescription>
        </SheetHeader>
      </div>
      {items.length === 0 ? (
        <div className="grid flex-1 content-center justify-items-center px-8 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-slate-100 text-slate-400">
            <ShoppingBag className="size-6" />
          </span>
          <p className="mt-4 font-bold text-slate-900">
            Your enquiry cart is empty
          </p>
          <p className="mt-1 max-w-xs text-sm leading-5 text-slate-500">
            Add parts from a vehicle assembly to build your enquiry list.
          </p>
        </div>
      ) : (
        <>
          <div className="flex-1 divide-y divide-slate-100 overflow-y-auto px-5 sm:px-6">
            {items.map((item) => (
              <article key={item.id} className="py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-slate-900">
                        {item.partNumber}
                      </p>
                      {item.source === "bom" ? (
                        <span className="bg-secondary text-primary rounded-full px-2 py-1 text-xs font-medium">
                          Imported BOM
                        </span>
                      ) : (
                        <ProductTypeBadge productType={item.productType} />
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-700">
                      {item.description}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Brand: {item.brand || "—"} · Car Make: {item.carMake || item.vehicle || "—"} · Origin: {item.partsOrigin || "—"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Category: {item.partsCategory || item.productType || "—"} · Sub Category: {item.partsSubCategory || item.assemblyName || "—"}
                    </p>
                    {item.source !== "bom" && (
                      <p className="mt-1 truncate text-xs text-slate-500">
                        {item.brand} {item.vehicle} · {item.assemblyCode}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.partNumber}`}
                    onClick={() => removeItem(item.id)}
                    className="grid size-8 shrink-0 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
                <div className="mt-3 inline-flex h-9 items-center rounded-lg border border-slate-200">
                  <button
                    type="button"
                    aria-label={`Decrease ${item.partNumber} quantity`}
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    className="hover:text-primary grid size-8 place-items-center text-slate-500"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="min-w-8 text-center text-xs font-bold text-slate-800">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label={`Increase ${item.partNumber} quantity`}
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    className="hover:text-primary grid size-8 place-items-center text-slate-500"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="bg-primary/15 border-t border-slate-200 p-5 sm:p-6">
            {/* <div className="flex justify-between text-sm text-slate-600">
              <span>{items.length} parts</span>
              <strong className="text-slate-900">{totalQuantity} total qty</strong>
            </div> */}
            <p className="mt-2 text-[0.84rem] leading-5 text-slate-900">
              Pricing and availability will be confirmed with your enquiry.
            </p>

            <CartActions
              isAuthenticated={isAuthenticated}
              onNavigate={closeCart}
            />
          </div>

          <div className="bg-white p-5 sm:p-6">
            <div className="flex justify-between">
              <button
                type="button"
                onClick={clear}
                className="hover:bg-primary focus-visible:outline-primary inline-flex min-h-10 items-center gap-2 rounded-md px-4 text-sm font-medium text-[#d30000] hover:text-white focus-visible:outline-2"
              >
                <Trash2 aria-hidden="true" className="size-4" /> Clear cart
              </button>

              <Link
                href="/cart"
                onClick={closeCart}
                className="hover:bg-primary focus-visible:outline-primary inline-flex min-h-8 items-center gap-2 rounded-md px-3 text-sm font-medium text-[#1d1d1d] hover:text-white focus-visible:outline-2"
              >
                <ShoppingCart aria-hidden="true" className="size-4" /> Go to
                Cart
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function MobileNavigation({
  isAuthenticated,
  settings
}: {
  isAuthenticated: boolean;
  settings: SiteSettings;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const savedNavItems = settings.navItems.filter(
    (item) => item.name.toLowerCase() !== settings.productLabel.toLowerCase()
  );
  const productInsertIndex = Math.max(
    0,
    savedNavItems.findIndex((item) => item.name.toLowerCase() === "career")
  );
  const navItemsBeforeProducts = savedNavItems.slice(0, productInsertIndex);
  const navItemsAfterProducts = savedNavItems.slice(productInsertIndex);
  return (
    <nav className="mt-8 space-y-1" aria-label="Mobile navigation">
      {navItemsBeforeProducts.map((item) => (
        <SheetClose key={item.href} asChild>
          <Link
            href={item.href}
            className="block border-b border-slate-100 py-3 font-semibold"
          >
            {item.name}
          </Link>
        </SheetClose>
      ))}
      <div className="border-b border-slate-100 pb-2">
        <button
          type="button"
          onClick={() =>
            setExpanded(expanded === "products" ? null : "products")
          }
          aria-expanded={expanded === "products"}
          className="flex w-full items-center justify-between py-3 text-left font-semibold"
        >
          {settings.productLabel}
          <ChevronDown
            className={`size-4 transition ${expanded === "products" ? "rotate-180" : ""}`}
          />
        </button>
        {expanded === "products" ? (
          <div className="border-l-2 border-[#0760BC] pl-4">
            <SheetClose asChild>
              <Link
                href="/products"
                className="block py-2 text-sm font-semibold text-[#0760BC]"
              >
                Browse all products
              </Link>
            </SheetClose>
            {megaMenuConfig.map((item) => (
              <SheetClose key={item.key} asChild>
                <Link
                  href={item.href}
                  className="block py-2 text-sm text-slate-500"
                >
                  {item.label}
                </Link>
              </SheetClose>
            ))}
          </div>
        ) : null}
      </div>
      {navItemsAfterProducts.map((item) => (
        <SheetClose key={item.href} asChild>
          <Link
            href={item.href}
            className="block border-b border-slate-100 py-3 font-semibold"
          >
            {item.name}
          </Link>
        </SheetClose>
      ))}
      <SheetClose asChild>
        <Link
          href={isAuthenticated ? "/account" : "/login"}
          className="text-primary flex items-center gap-2 border-t border-slate-100 py-4 font-semibold"
        >
          {isAuthenticated ? (
            "My Account"
          ) : (
            <>
              <LogIn aria-hidden="true" className="size-4" /> Login
            </>
          )}
        </Link>
      </SheetClose>
      <a
        href={`tel:${settings.phone.replace(/\s|-/g, "")}`}
        className="mt-5 flex items-center gap-3 border border-[#0760BC]/20 bg-[#0760BC]/5 p-4"
      >
        <Phone className="size-5 text-[#0760BC]" />
        <span>
          <span className="block text-xs text-slate-500">
            Need Spare Parts? Call Us
          </span>
          <strong>{settings.phone}</strong>
        </span>
      </a>
    </nav>
  );
}
