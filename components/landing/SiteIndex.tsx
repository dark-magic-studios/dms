"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/gtag";
import { PRODUCT_GROUPS } from "@/lib/products";

/** Index of everything on the page. A side list on wide screens, a menu on small ones. */
const SiteIndex = () => {
  const [current, setCurrent] = useState("studio");
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const ids = ["studio", "contact"].concat(
      PRODUCT_GROUPS.flatMap((group) => group.products.map((product) => product.slug)),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setCurrent(entry.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    const menu = menuRef.current;
    const wide = window.matchMedia("(min-width: 1100px)");
    // The side list is always open. The small menu starts closed.
    const sync = () => {
      if (menu) menu.open = wide.matches;
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu && !wide.matches) menu.open = false;
    };
    sync();
    wide.addEventListener("change", sync);
    window.addEventListener("keydown", onKey);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", sync);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const follow = (slug: string) => {
    trackEvent("nav_click", { category: "navigation", label: slug });
    if (menuRef.current && !window.matchMedia("(min-width: 1100px)").matches) {
      menuRef.current.open = false;
    }
  };

  const linkTo = (slug: string, name: string) => (
    <a
      href={`#${slug}`}
      aria-current={current === slug ? "location" : undefined}
      onClick={() => follow(slug)}
    >
      {name}
    </a>
  );

  return (
    <nav className="index" aria-label="Everything on this page">
      <details ref={menuRef}>
        <summary>Index</summary>
        <div className="index__list">
          {linkTo("studio", "Dark Magic Studios")}
          {PRODUCT_GROUPS.map((group) => (
            <div key={group.label} className="index__group">
              <p>{group.label}</p>
              <ul role="list">
                {group.products.map((product) => (
                  <li key={product.slug}>{linkTo(product.slug, product.name)}</li>
                ))}
              </ul>
            </div>
          ))}
          {linkTo("contact", "Contact")}
        </div>
      </details>
    </nav>
  );
};

export default SiteIndex;
