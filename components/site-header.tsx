import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { NAV_LINKS, SITE_TITLE } from "@/lib/site";

import styles from "./site-chrome.module.css";

export function SiteHeader({ home = false }: { readonly home?: boolean }) {
  return (
    <header className={styles.header} data-home={home}>
      <nav aria-label="Primary">
        <Link href="/" className={styles.brand} aria-current={home ? "page" : undefined} aria-label={SITE_TITLE}>
          <Image src="/home/eric.png" width={44} height={44} alt="" loading="eager" />
          <span>{SITE_TITLE}</span>
        </Link>
        {NAV_LINKS.map((link) => {
          if (home && link.href === "/about") return null;
          return link.external ? (
            <a className={styles.github} key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {link.label} <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          ) : (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          );
        })}
      </nav>
    </header>
  );
}
