import Link from "next/link";
import { categories } from "@/lib/catalog";
import { ArrowIcon } from "./icons";

export function CategoryArchives() {
  return (
    <div className="category-archive-grid">
      {categories.map((category) => <Link className="category-archive-card" href={`/danh-muc/${category.slug}`} key={category.slug}>
        <span className="category-archive-copy"><span><strong>{category.name}</strong><small>{category.description}</small></span><ArrowIcon /></span>
      </Link>)}
    </div>
  );
}
