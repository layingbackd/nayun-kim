import BodyClass from "@/components/BodyClass";
import HomeVideo from "@/components/HomeVideo";
import SiteMenu from "@/components/SiteMenu";
import {
  AppleIcon,
  InstagramIcon,
  SpotifyIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { site, home, menu } = await getContent();

  return (
    <>
      <BodyClass className="" />
      <div className="site" id="site">
        <div className="stage">
          <div className="bg" aria-hidden="true">
            <HomeVideo video={home.video} poster={home.poster} />
            <div className="bg__fallback" />
            <div className="bg__veil" />
          </div>

          <main className="home" id="home">
            <a className="brand" href="/" aria-label="Nayun Kim — Home">
              <img src={site.logoHome} alt="Nayun Kim" width="330" height="102" />
            </a>

            <section className="release" aria-label="Latest release">
              <p className="release__title">{home.releaseTitle}</p>
              <a
                className="listen"
                href={home.listenUrl || site.spotify}
                target="_blank"
                rel="noopener noreferrer"
              >
                {home.listenLabel}
              </a>
              <ul className="socials" aria-label="Streaming and social links">
                <li>
                  <a className="social" href={site.spotify} target="_blank" rel="noopener noreferrer" aria-label="Spotify">
                    <SpotifyIcon />
                  </a>
                </li>
                <li>
                  <a className="social" href={site.appleMusic} target="_blank" rel="noopener noreferrer" aria-label="Apple Music">
                    <AppleIcon />
                  </a>
                </li>
                <li>
                  <a className="social" href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    <YoutubeIcon />
                  </a>
                </li>
                <li>
                  <a className="social" href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <InstagramIcon />
                  </a>
                </li>
              </ul>
            </section>

            <p className="bio">{home.bio}</p>
          </main>
        </div>

        <SiteMenu home links={menu} />
      </div>
    </>
  );
}
