import LogoSlot from "@/components/landing/LogoSlot";

/** The studio's own mark, then the fall through the middle of it. */
const StudioScene = () => (
  <header className="studio" id="studio" data-scene>
    <div className="studio__stage">
      <LogoSlot src="/logos/mark.webp" alt="" className="studio__mark" preload />
      <div className="studio__copy">
        <h1 className="studio__title">
          Nobody&apos;s here.
          <br />
          The software works.
        </h1>
        <p className="studio__lede">
          Dark Magic Studios is a ghost studio. It makes developer tools and one wrestling game.
        </p>
      </div>
      <p className="studio__silence">Everything past this point was made here.</p>
    </div>
  </header>
);

export default StudioScene;
