"use client";

import { useRef, useState } from "react";
import {
  WizardAvatar,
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
  const exportRef = useRef<HTMLDivElement>(null);

  const renderedSvg = () => {
    const svg = exportRef.current?.querySelector("svg");
    if (!svg) return null;
    return `<?xml version="1.0" encoding="UTF-8"?>\n${new XMLSerializer().serializeToString(svg)}`;
  };

  const save = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const downloadSvg = () => {
    const svg = renderedSvg();
    if (!svg) return;
    save(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }), "my-wizard.svg");
  };

  const downloadWebp = async () => {
    const svg = renderedSvg();
    if (!svg) return;
    const svgUrl = URL.createObjectURL(
      new Blob([svg], { type: "image/svg+xml;charset=utf-8" }),
    );
    try {
      const img = new Image();
      img.src = svgUrl;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, 512, 512);
      canvas.toBlob((blob) => {
        if (blob) save(blob, "my-wizard.webp");
      }, "image/webp", 0.92);
    } finally {
      URL.revokeObjectURL(svgUrl);
    }
  };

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
          <div className="wizards__save">
            <span className="wizards__save-label">Save your wizard</span>
            <div className="wizards__save-actions">
              <button type="button" className="wa-button" onClick={downloadSvg}>
                Download SVG
              </button>
              <button
                type="button"
                className="wa-button"
                onClick={() => void downloadWebp()}
              >
                Download WebP
              </button>
            </div>
          </div>
          <div ref={exportRef} hidden aria-hidden="true">
            <WizardAvatar avatar={wizard} size={512} />
          </div>
        </div>
      </div>
    </article>
  );
};

export default WizardsScene;
