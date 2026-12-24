import { tiktokVideoIds } from "@/lib/tiktok-videos";
import { socialLinks } from "@/lib/social";

export function TikTokSection() {
  const url = socialLinks.tiktok;
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="text-2xl font-semibold">See us in motion</h2>
      {tiktokVideoIds.length === 0 ? (
        <a href={url ?? "#"} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded bg-black px-4 py-2 text-white">
          Watch us on TikTok
        </a>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {tiktokVideoIds.map((id) => (
            <div key={id} className="aspect-[9/16]">
              <blockquote className="tiktok-embed" cite={`${BUSINESS.social.tiktok}/video/${id}`} data-video-id={id}></blockquote>
            </div>
          ))}
        </div>
      )}
      {/* CSP note: when embeds enabled, add https://www.tiktok.com to script-src and frame-src. */}
    </section>
  );
}
import { BUSINESS } from "@/lib/site-settings";
