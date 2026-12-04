export function isNavItemActive(
  pathname: string,
  hash: string,
  href: string,
): boolean {
  const hashIndex = href.indexOf("#");

  if (hashIndex >= 0) {
    const basePath = href.slice(0, hashIndex) || "/";
    const targetHash = href.slice(hashIndex);
    return pathname === basePath && hash === targetHash;
  }

  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}
