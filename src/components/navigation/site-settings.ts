export const DEFAULT_SITE_SETTINGS = {
  metaTitle: "Bajrang Auto Parts | Quality Automotive Spare Parts",
  metaDescription: "Bajrang Auto Parts is a trusted exporter of quality automotive spare parts.",
  logoUrl: "/img/common/logo.png",
  phone: "+91 971-8346-347",
  email: "info@bajrangautoparts.com",
  wholesaleText: "Wholesale & Export",
  genuinePartsText: "Genuine Parts",
  productLabel: "Products",
  signInText: "Sign In",
  cartText: "Enquiry Cart",
  navItems: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Career", href: "/careers" },
    { name: "Contact", href: "/contact" }
  ]
};

/** Normalize the settings API's supported response shapes for the store UI. */
export function normalizeSiteSettings(value: unknown): typeof DEFAULT_SITE_SETTINGS {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return DEFAULT_SITE_SETTINGS;
  }

  const record = value as Record<string, unknown>;
  const candidate = record.siteSettings ?? record.settings ?? record;
  if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
    return DEFAULT_SITE_SETTINGS;
  }

  const settings = candidate as Record<string, unknown>;
  const navItems = Array.isArray(settings.navItems)
    ? settings.navItems.filter(
        (item): item is { name: string; href: string } =>
          Boolean(item) &&
          typeof item === "object" &&
          typeof (item as Record<string, unknown>).name === "string" &&
          typeof (item as Record<string, unknown>).href === "string"
      )
    : DEFAULT_SITE_SETTINGS.navItems;

  return {
    ...DEFAULT_SITE_SETTINGS,
    ...Object.fromEntries(
      Object.keys(DEFAULT_SITE_SETTINGS)
        .filter((key) => key !== "navItems")
        .map((key) => [
          key,
          typeof settings[key] === "string"
            ? settings[key]
            : DEFAULT_SITE_SETTINGS[key as keyof typeof DEFAULT_SITE_SETTINGS]
        ])
    ),
    navItems
  } as typeof DEFAULT_SITE_SETTINGS;
}
