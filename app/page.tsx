import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkGroup, type Work } from "@/components/work-group";
import { featuredProjects } from "@/lib/projects";
import { SITE_DESCRIPTION } from "@/lib/site";
import browser from "@/public/home/browser.webp";
import cargo from "@/public/home/cargo.webp";
import folder from "@/public/home/folder.webp";
import grass from "@/public/home/iconify.webp";
import markdown from "@/public/home/markdown.webp";
import documentPreview from "@/public/home/markdown-preview.webp";
import notes from "@/public/home/notes.webp";
import eye from "@/public/home/omniview.webp";
import photo from "@/public/home/photo.webp";
import filmPreview from "@/public/home/quick-look.webp";
import sushi from "@/public/home/sushi.webp";
import terminal from "@/public/home/terminal.webp";

import styles from "./page.module.css";

function select(name: string, icon: StaticImageData, caption: string): Work {
  const entry = featuredProjects.find((project) => project.name === name);
  if (!entry) throw new Error(`Unknown project: ${name}`);
  return { ...entry, icon, caption };
}

const omniView: Work = {
  name: "OmniView",
  href: "/omniview/",
  caption: "Press Space in Finder to preview videos, archives and more.",
  cover: filmPreview,
  secondPreview: documentPreview,
  icon: eye,
};
const typen = select("Typen", markdown, "A Markdown editor that only changes what you type.");
const iconify = { ...select("iconify", grass, "Give your Finder folders a new look."), name: "Iconify" };
const quickSwitch = select("BrowserQuickSwitch", browser, "Switch your default browser from the menu bar.");
const biji = {
  ...select("biji-cli", terminal, "Search and edit Get笔记 notes from your terminal."),
  href: "https://github.com/Gitnapp/biji-cli",
};
const queue = select("sushiro-skill", sushi, "Check the wait at Sushiro before you leave.");
const cargoCalc = select("cargo-loading-calc", cargo, "See how your boxes fit in a shipping container.");

function shortcut({ name, icon }: Work) {
  return { name, icon, href: `#${name.toLowerCase()}` };
}

const shortcuts = [
  [
    { name: "About me", icon: photo, href: "/about/" },
    { name: "All projects", icon: folder, href: "/projects/" },
    shortcut(typen),
    shortcut(biji),
    shortcut(omniView),
  ],
  [
    { name: "Writing", icon: notes, href: "/archive/" },
    shortcut(iconify),
    shortcut(queue),
    shortcut(cargoCalc),
    shortcut(quickSwitch),
  ],
];

function ProjectFan() {
  return (
    <nav className={styles.fan} aria-label="Explore my work">
      {shortcuts.map((group) => (
        <ul key={group[0].name}>
          {group.map(({ name, href, icon }) => (
            <li key={href}>
              <a href={href} aria-label={name}>
                <Image src={icon} alt="" loading="eager" />
                <span aria-hidden="true">{name}</span>
              </a>
            </li>
          ))}
        </ul>
      ))}
    </nav>
  );
}

export default function HomePage() {
  return (
    <>
      <SiteHeader home />
      <main className={styles.home}>
        <section className={styles.hero} aria-labelledby="intro">
          <ProjectFan />
          <h1 id="intro">{SITE_DESCRIPTION}</h1>
          <div className={styles.actions}>
            <a href="#work" className={styles.primary}>
              Selected work <ArrowDown aria-hidden="true" />
            </a>
            <Link href="/about/" className={styles.secondary}>About me</Link>
          </div>
        </section>

        <WorkGroup id="work" title="Made for Mac." items={[omniView, typen, iconify, quickSwitch]} />
        <WorkGroup id="tools" title="More tools." items={[biji, queue, cargoCalc]} />
        <Link href="/projects/" className={styles.secondary}>
          All projects <ArrowRight aria-hidden="true" />
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
