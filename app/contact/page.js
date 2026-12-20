import BodyClass from "@/components/BodyClass";
import SiteMenu from "@/components/SiteMenu";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact — Nayun Kim",
};

export default async function ContactPage() {
  const { site, contact, menu } = await getContent();

  return (
    <>
      <BodyClass className="theme-a" />
      <div className="site theme-a" id="site">
        <SiteMenu logo={site.logoInner} links={menu} />
        <main className="a-main">
          <section className="contact" aria-label="Contact">
            <div className="contact__group">
              <span className="contact__label">{contact.emailLabel}</span>
              <a className="contact__link" href={`mailto:${contact.email || site.email}`}>
                {contact.email || site.email}
              </a>
            </div>
            <div className="contact__group">
              <span className="contact__label">{contact.snsLabel}</span>
              <a
                className="contact__link"
                href={contact.snsUrl || site.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.snsText}
              </a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
