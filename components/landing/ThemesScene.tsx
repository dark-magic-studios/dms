"use client";

import { useState, type CSSProperties } from "react";
import LogoSlot from "@/components/landing/LogoSlot";
import ProductLabel from "@/components/landing/ProductLabel";
import ThemeSample from "@/components/landing/ThemeSample";
import { EDITOR_THEMES } from "@/lib/editor-themes";
import { DARK_MAGIC_THEMES } from "@/lib/products";

/** A room painted with whichever Dark Magic theme is selected. */
const ThemesScene = () => {
  const [selected, setSelected] = useState(EDITOR_THEMES[0]);

  const paint = {
    "--t-background": selected.background,
    "--t-foreground": selected.foreground,
    "--t-gutter": selected.gutter,
    "--t-keyword": selected.keyword,
    "--t-text": selected.text,
    "--t-call": selected.call,
    "--t-number": selected.number,
    "--t-comment": selected.comment,
    "--t-variable": selected.variable,
    "--t-type": selected.type,
  } as CSSProperties;

  return (
    <article
      className="themes"
      id={DARK_MAGIC_THEMES.slug}
      aria-labelledby={`${DARK_MAGIC_THEMES.slug}-name`}
      data-tone={selected.id === "light" ? "light" : "dark"}
      style={paint}
      data-scene
    >
      <div className="themes__room">
        <div className="themes__object">
          <LogoSlot
            src={DARK_MAGIC_THEMES.logo}
            alt="Dark Magic Themes logo"
            solidity={DARK_MAGIC_THEMES.solidity}
            threshold={DARK_MAGIC_THEMES.threshold}
          />
          <ProductLabel product={DARK_MAGIC_THEMES} />
        </div>
        <div className="themes__bench">
          <fieldset className="themes__picker">
            <legend>Theme</legend>
            {EDITOR_THEMES.map((theme) => (
              <label key={theme.id}>
                <input
                  type="radio"
                  name="editor-theme"
                  value={theme.id}
                  checked={theme.id === selected.id}
                  onChange={() => setSelected(theme)}
                />
                <span>{theme.name}</span>
              </label>
            ))}
          </fieldset>
          <ThemeSample />
        </div>
      </div>
    </article>
  );
};

export default ThemesScene;
