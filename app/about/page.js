import BodyClass from "@/components/BodyClass";
import SiteMenu from "@/components/SiteMenu";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About — Nayun Kim",
  description: "London/Seoul-based vocal and singer-songwriter Nayun Kim.",
};

export default async function AboutPage() {
  const { site, about, menu } = await getContent();

  return (
    <>
      <BodyClass className="theme-a" />
      <div className="site theme-a" id="site">
        <SiteMenu logo={site.logoInner} links={menu} />
        <main className="a-main">
          <section className="a-section about-page" aria-label="About">
            <div className="about-id">
              <p className="about-id__name">{about.name}</p>
              <p className="about-id__line">{about.location}</p>
              <p className="about-id__line">{about.role}</p>
            </div>

            <img
              className="a-portrait"
              src={about.photo}
              alt={about.name}
              width="1120"
              height="1400"
            />

            <p className="a-bio">{about.bio}</p>
          </section>

          <section className="a-section a-section--dark" id="press" aria-label="EPK / Press Kit">
            <h2 className="a-heading">{about.discographyTitle}</h2>
            <ul className="a-list">
              {about.discography.map((item) => (
                <li key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="a-sub">{about.interviewTitle}</p>
            <ul className="a-list">
              {about.interviews.map((item) => (
                <li key={item.label}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <p className="a-sub">{about.businessTitle}</p>
            <ul className="a-list">
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
