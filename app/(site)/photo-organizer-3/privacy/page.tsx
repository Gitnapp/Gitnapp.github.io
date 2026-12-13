import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Photo Organizer 3 隐私政策",
  description: "了解 Photo Organizer 3 如何在设备上处理照片、保存整理进度，以及如何调整访问权限。",
};

export default function PhotoOrganizerPrivacy() {
  return (
    <article className="max-w-3xl" lang="zh-Hans">
      <PageHero title="Photo Organizer 3 隐私政策" subtitle="生效日期 2026 年 12 月 13 日" />
      <div className="mt-10 space-y-8 text-sm leading-7">
        <section>
          <h2 className="mb-2 text-base font-semibold">照片在设备上处理</h2>
          <p>Photo Organizer 3 无需注册账号。获得授权后，应用使用 Apple 的照片和视觉分析框架，在本机读取照片、拍摄时间和收藏状态等信息，用于分类、评分和相似照片对照。应用不会将照片、照片标识、分析结果或整理记录发送给开发者或广告商，也没有第三方统计、广告或跨应用追踪。</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-semibold">本机存储和权限</h2>
          <p>应用在本机保存分析缓存、偏好和待整理清单，供下次继续使用。你可以在清单内移除项目，或在系统设置的「隐私与安全性」中更改或撤销照片权限。撤销权限会限制后续访问，不会自动清除已保存的清单和缓存。</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-semibold">相簿与删除</h2>
          <p>创建相簿或从图库删除指定照片都需要你的确认。若开启了 iCloud 照片，Apple 会按你的设置同步图库变化。应用不会自行备份原片。</p>
        </section>
        <section>
          <h2 className="mb-2 text-base font-semibold">邮件支持和外部服务</h2>
          <p>如果你主动发来邮件，开发者会使用你的邮箱和邮件内容处理问题。有关隐私或删除支持邮件的请求，请发至 <a className="underline" href="mailto:hola.zijian@gmail.com">hola.zijian@gmail.com</a>。</p>
          <p>App Store 下载和 iCloud 服务由 Apple 提供。本网页由 GitHub Pages 托管。相关服务提供商按各自的隐私政策处理信息。</p>
        </section>
        <Link className="underline" href="/photo-organizer-3/">返回 Photo Organizer 3 支持</Link>
      </div>
    </article>
  );
}
