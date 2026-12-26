import ContactScene from "@/components/landing/ContactScene";
import Exhibit from "@/components/landing/Exhibit";
import GameScene from "@/components/landing/GameScene";
import GlyphField from "@/components/landing/GlyphField";
import SiteIndex from "@/components/landing/SiteIndex";
import StudioScene from "@/components/landing/StudioScene";
import ThemesScene from "@/components/landing/ThemesScene";
import WizardsScene from "@/components/landing/WizardsScene";
import { GITMOIRE, HEXTAB, HOCUS, PULSEBOOK, SIGNUM, VITREUS } from "@/lib/products";

const Home = () => (
  <div className="landing">
    <GlyphField />
    <SiteIndex />
    <StudioScene />
    <main>
      <section aria-labelledby="release-heading">
        <h2 className="group-heading" id="release-heading">
          In release
        </h2>
        <Exhibit product={GITMOIRE} layout="grand" />
        <Exhibit product={HOCUS} layout="left" />
        <Exhibit product={SIGNUM} layout="small" />
        <ThemesScene />
        <WizardsScene />
      </section>
      <section aria-labelledby="games-heading">
        <h2 className="group-heading" id="games-heading">
          Our games
        </h2>
        <GameScene />
      </section>
      <section aria-labelledby="development-heading">
        <h2 className="group-heading" id="development-heading">
          In development
        </h2>
        <Exhibit product={HEXTAB} layout="grand" />
        <Exhibit product={VITREUS} layout="low" />
        <Exhibit product={PULSEBOOK} layout="small" />
      </section>
    </main>
    <ContactScene />
  </div>
);

export default Home;
