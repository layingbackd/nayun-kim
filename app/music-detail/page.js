import BodyClass from "@/components/BodyClass";
import LanguageSwitch from "@/components/LanguageSwitch";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { musicDetail } = await getContent();
  return { title: `${musicDetail.title} — Nayun Kim` };
}

export default async function MusicDetailPage() {
  const { musicDetail } = await getContent();
  const paragraphs = String(musicDetail.body || "")
    .split(/\n{2,}/)
    .filter(Boolean);

  return (
    <>
      <BodyClass className="theme-moreinfo" />
      <div className="site site--moreinfo theme-moreinfo" id="site">
        <LanguageSwitch />
        <a className="moreinfo-close" href="/music" aria-label="Close">
          ×
        </a>

        <main className="moreinfo">
          <h1 className="moreinfo__title">{musicDetail.title}</h1>

          <dl className="moreinfo__credits">
            {musicDetail.credits.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <hr className="moreinfo__rule" />
          <p className="moreinfo__quote">{musicDetail.quote}</p>
          <div className="moreinfo__body">
            {paragraphs.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
