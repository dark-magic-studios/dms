import LogoSlot from "@/components/landing/LogoSlot";
import ProductLabel from "@/components/landing/ProductLabel";
import type { Product } from "@/lib/products";

type ExhibitProps = {
  product: Product;
  /** Where the object hangs in its room. */
  layout: "grand" | "left" | "small" | "low";
};

const Exhibit = ({ product, layout }: ExhibitProps) => (
  <article
    className={`exhibit exhibit--${layout}`}
    id={product.slug}
    aria-labelledby={`${product.slug}-name`}
    data-scene
  >
    <div className="exhibit__room">
      <LogoSlot
        src={product.logo}
        alt={`${product.name} logo`}
        solidity={product.solidity}
        threshold={product.threshold}
      />
      <ProductLabel product={product} />
    </div>
  </article>
);

export default Exhibit;
