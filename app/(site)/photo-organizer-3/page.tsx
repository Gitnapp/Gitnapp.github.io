import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Photo Organizer 3 支持",
  description: "了解如何在 iPhone、iPad 和 Mac 上授权照片访问、整理相似照片及管理待整理清单。",
};

export default function PhotoOrganizerSupport() {
  return (
    <article className="max-w-3xl" lang="zh-Hans">
      <PageHero title="Photo Organizer 3 支持" subtitle="适用于 iOS 26、iPadOS 26、macOS 26 及更新版本" />
      <div className="mt-10 space-y-8 text-sm leading-7">
        <section>
          <h2 className="mb-2 text-base font-semibold">为什么有些照片没有出现？</h2>
          <p>在系统设置的「隐私与安全性」中打开「照片」，查看 Photo Organizer 3 的访问范围。iPhone 和 iPad 只能分析你允许访问的照片。在 Mac 上，请允许完全访问。只保存在 iCloud 中的原片可能需要先在系统「照片」中打开并下载。</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-semibold">怎样整理连拍？</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>打开「相似与重复」，并排对照照片。评分只供参考，保留哪张由你决定。</li>
            <li>勾选照片并加入「待整理」。你可以切到其他分类继续挑选，也可以下次再处理。</li>
            <li>在「待整理」中创建相簿，或从清单中移除照片。这两项操作都会保留图库原片。</li>
          </ol>
        </section>
        <section>
          <h2 className="mb-2 text-base font-semibold">删除会影响其他设备吗？</h2>
          <p>应用不会自动删除照片。只有手动加入「待整理」后再次确认，才会从图库删除。开启 iCloud 照片后，系统会将删除同步到其他设备。如有误删，请尽快查看系统「照片」中的「最近删除」。</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-semibold">联系开发者</h2>
          <p>请将设备型号、系统版本和复现步骤发至 <a className="underline" href="mailto:hola.zijian@gmail.com">hola.zijian@gmail.com</a>。无需发送私人照片或图库文件。</p>
        </section>
        <Link className="underline" href="/photo-organizer-3/privacy/">隐私政策</Link>
      </div>
    </article>
  );
}
