"use client";

import { useState } from "react";
import {
  WizardBuilder,
  seededWizardAvatar,
  type WizardAvatar as WizardAvatarData,
} from "dark-magic-avatars";
import "dark-magic-avatars/builder.css";
import LogoSlot from "@/components/landing/LogoSlot";
import ProductLabel from "@/components/landing/ProductLabel";
import { DARK_MAGIC_AVATARS } from "@/lib/products";

/**
 * The exhibit is the product: a working wizard builder, live on the page.
 * Every part, colour, class and style the package ships is in there.
 */
const WizardsScene = () => {
  const [wizard, setWizard] = useState<WizardAvatarData>(() =>
    seededWizardAvatar("merlin", "#8C15F9"),
  );

  return (
    <article
      className="wizards"
      id={DARK_MAGIC_AVATARS.slug}
      aria-labelledby={`${DARK_MAGIC_AVATARS.slug}-name`}
      data-scene
    >
      <div className="wizards__room">
        <div className="wizards__object">
          <LogoSlot
            src={DARK_MAGIC_AVATARS.logo}
            alt="Dark Magic Avatars logo: a bearded wizard in a purple crescent-moon hat conjuring purple flame"
            solidity={DARK_MAGIC_AVATARS.solidity}
            threshold={DARK_MAGIC_AVATARS.threshold}
          />
          <ProductLabel product={DARK_MAGIC_AVATARS} />
        </div>
        <div className="wizards__bench">
          <WizardBuilder
            value={wizard}
            onChange={setWizard}
            seed="merlin"
            accent="#8C15F9"
            name="Your wizard"
          />
        </div>
      </div>
    </article>
  );
};

export default WizardsScene;
