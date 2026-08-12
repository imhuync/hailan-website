import Image from "next/image";
import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
  imagePosition?: string;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
  imagePosition = "center",
}: PageIntroProps) {
  return (
    <section className="page-intro shell">
      <div className="page-intro-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {children && <div className="page-intro-actions">{children}</div>}
      </div>
      <div className="page-intro-media">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 760px) 100vw, 48vw"
          style={{ objectPosition: imagePosition }}
        />
      </div>
    </section>
  );
}
