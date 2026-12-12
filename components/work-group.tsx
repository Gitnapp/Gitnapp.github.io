import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import type { Project } from "@/lib/projects";

import styles from "./work-group.module.css";

export type Work = Pick<Project, "name" | "href" | "cover"> & {
  icon: StaticImageData;
  caption: string;
  secondPreview?: StaticImageData;
};

export function WorkGroup({
  title,
  items,
  id,
}: {
  readonly title: string;
  readonly items: Work[];
  readonly id: "work" | "tools";
}) {
  return (
    <section id={id} className={styles.collection} aria-labelledby={`${id}-title`}>
      <div className={styles.stack} aria-hidden="true">
        {items.map(({ name, icon }) => <Image key={name} src={icon} alt="" />)}
      </div>
      <h2 id={`${id}-title`}>{title}</h2>
      <ul className={styles.gallery}>
        {items.map(({ name, href, caption, cover, secondPreview }) => {
          const external = !href.startsWith("/");
          return (
            <li key={name}>
              <Link
                id={name.toLowerCase()}
                href={href}
                prefetch={false}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
              >
                <div className={secondPreview ? styles.previews : styles.frame}>
                  {secondPreview && <Image src={secondPreview} alt="" />}
                  <Image src={cover} alt="" />
                </div>
                <h3>
                  {name}
                  {external ? <ArrowUpRight aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
                </h3>
                <p>{caption}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
