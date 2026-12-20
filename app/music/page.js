import BodyClass from "@/components/BodyClass";
import MusicCarousel from "@/components/MusicCarousel";
import SiteMenu from "@/components/SiteMenu";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Music — Nayun Kim",
};

export default async function MusicPage() {
  const { site, music, menu } = await getContent();

  return (
    <>
      <BodyClass className="theme-a" />
      <div className="site theme-a" id="site">
        <SiteMenu logo={site.logoInner} links={menu} />
        <main className="a-main">
          <section className="a-section music-page" aria-label="Music archive">
            <MusicCarousel slides={music.slides} listenLabel={music.listenLabel} />
            <a className="music-more" href={music.moreUrl || "/music-detail"}>
              {music.moreLabel}
            </a>
          </section>
        </main>
      </div>
    </>
  );
}
