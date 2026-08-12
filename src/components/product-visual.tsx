import { ImageIcon } from "./icons";

export function ProductVisual({ image, position = "center", className = "" }: { image?: string; position?: string; className?: string }) {
  if (image) {
    // User-uploaded images may be data URLs, so a plain img is intentional here.
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={`product-image ${className}`} src={image} alt="" style={{ objectPosition: position }} />;
  }

  return <div className={`product-placeholder ${className}`} role="img" aria-label="Ảnh sản phẩm đang được cập nhật"><ImageIcon weight="thin"/><span>Ảnh sản phẩm</span></div>;
}
