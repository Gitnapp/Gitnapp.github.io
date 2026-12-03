import type { Metadata } from "next";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "OmniView Privacy Policy" };

export default function OmniViewPrivacyPage() {
  return (
    <article className="max-w-3xl">
      <PageHero title="OmniView 隐私政策" subtitle="生效日期 2026 年 12 月 3 日" />
      <div className="mt-10 space-y-8 text-sm leading-7">
        <section>
          <h2 className="mb-2 text-base font-semibold">文件和设置</h2>
          <p>OmniView 在你的 Mac 上处理你通过 Finder 快速查看打开的文件和文件夹。排版设置及支持格式的阅读进度保存在本机。应用不要求创建账户，不向开发者上传文件或阅读记录，也没有广告、用户追踪或使用分析。</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-semibold">支持请求</h2>
          <p>如果你通过邮件联系开发者，我们会使用你主动提供的邮箱及内容回复和处理问题。你可以联系 <a className="underline" href="mailto:hola.zijian@gmail.com">hola.zijian@gmail.com</a>，询问或请求删除支持往来中的个人信息。</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-semibold">外部服务</h2>
          <p>App Store 下载由 Apple 处理，本网站由 GitHub Pages 托管。通过浏览器访问该网站时，相关服务提供商按其各自的隐私政策处理信息。</p>
        </section>
        <Link className="underline" href="/omniview/">OmniView 支持</Link>
      </div>
    </article>
  );
}
