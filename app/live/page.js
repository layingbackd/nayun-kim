import BodyClass from "@/components/BodyClass";
import LiveList from "@/components/LiveList";
import SiteMenu from "@/components/SiteMenu";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Live & Performance — Nayun Kim",
};

export default async function LivePage() {
  const { site, live, menu } = await getContent();

  return (
    <>
      <BodyClass className="theme-a" />
      <div className="site theme-a" id="site">
        <SiteMenu logo={site.logoInner} links={menu} />
        <main className="a-main">
          <section className="a-section live-page" aria-label="Live and performance">
            <div className="live-hero" aria-hidden="true">
              <img className="live-hero__ring live-hero__ring--1" src={live.ring1 || "/ring.svg"} alt="" width="23" height="34" />
              <img className="live-hero__ring live-hero__ring--2" src={live.ring2 || "/ring1.svg"} alt="" width="33" height="36" />
              <img className="live-hero__ring live-hero__ring--3" src={live.ring3 || "/ring3.svg"} alt="" width="23" height="34" />
              <p className="live-hero__title">{live.title}</p>
            </div>
            <p className="live-hero__meta">{live.meta}</p>
            <LiveList items={live.items} />
          </section>
        </main>
      </div>
    </>
  );
}
