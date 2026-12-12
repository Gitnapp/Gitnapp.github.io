import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { GITHUB_URL, SITE_TITLE } from "@/lib/site";

import styles from "./site-chrome.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <small>© {new Date().getFullYear()} {SITE_TITLE}</small>
      <nav aria-label="Footer">
        <Link href="/projects/">Projects</Link>
        <Link href="/archive/">Writing</Link>
        <a href="/rss.xml">RSS</a>
        <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
        <a href="#top" aria-label="Back to top"><ArrowUp aria-hidden="true" size={18} /></a>
      </nav>
    </footer>
  );
}
