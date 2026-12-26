import TrackedLink from "@/components/TrackedLink";
import CopyCommand from "@/components/landing/CopyCommand";
import type { Product } from "@/lib/products";

type ProductLabelProps = {
  product: Product;
};

/** Every object on the page carries the same label. */
const ProductLabel = ({ product }: ProductLabelProps) => (
  <div className="label">
    <h3 className="label__name" id={`${product.slug}-name`}>
      {product.name}
    </h3>
    <p className="label__kind">{product.kind}</p>
    <p className="label__text">{product.description}</p>
    <p className="label__status">{product.status}</p>
    {product.command ? <CopyCommand command={product.command} /> : null}
    {product.links.length > 0 ? (
      <ul className="label__links" role="list">
        {product.links.map((link) => (
          <li key={link.href}>
            <TrackedLink
              className="link"
              href={link.href}
              external={link.external}
              {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              eventName="product_link_click"
              eventCategory="products"
              eventLabel={`${product.slug}: ${link.label}`}
            >
              {link.label}
            </TrackedLink>
          </li>
        ))}
      </ul>
    ) : null}
  </div>
);

export default ProductLabel;
