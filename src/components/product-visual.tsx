import { ImageIcon } from "./icons";

export function ProductVisual({ image, position = "center", className = "", alt = "" }: { image?: string; position?: string; className?: string; alt?: string }) {
  if (image) {
    // User-uploaded images may be data URLs, so a plain img is intentional here.
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`product-image block ${className}`} src={image} alt={alt} loading="lazy" style={{ objectPosition: position }} />;
  }

  return <div className={`product-placeholder flex items-center justify-center gap-2 bg-[var(--surface-muted)] text-[var(--ink-muted)] ${className}`} role="img" aria-label={alt || "Ảnh sản phẩm đang được cập nhật"}><ImageIcon weight="thin"/><span>Ảnh sản phẩm</span></div>;
}
