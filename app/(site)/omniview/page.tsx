import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "OmniView Support" };

export default function OmniViewSupportPage() {
  return (
    <article className="max-w-3xl">
      <PageHero title="OmniView 支持" subtitle="Finder 多格式快速查看 · macOS 15.6 或更新版本" />
      <div className="mt-10 space-y-8 text-sm leading-7">
        <section>
          <h2 className="mb-2 text-base font-semibold">启用快速查看</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>打开 OmniView，点击「快速查看设置」。</li>
            <li>在「系统设置 → 通用 → 登录项与扩展 → 快速查看」开启所需扩展。</li>
            <li>在 Finder 选中受支持的文件，按空格预览。可从 OmniView 打开内置示例。</li>
          </ol>
        </section>
        <section>
          <h2 className="mb-2 text-base font-semibold">联系开发者</h2>
          <p>问题反馈和功能建议请发至 <a className="underline" href="mailto:hola.zijian@gmail.com">hola.zijian@gmail.com</a>。</p>
          <p>报告预览问题时，可附上 macOS 版本、文件扩展名和复现步骤。请先移除截图或样例中的个人信息。</p>
        </section>
        <Link className="underline" href="/omniview/privacy/">隐私政策</Link>
      </div>
    </article>
  );
}
