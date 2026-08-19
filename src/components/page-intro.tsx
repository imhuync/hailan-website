import Image from "next/image";
import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow?: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
  imagePosition?: string;
};

export function PageIntro({
  title,
  description,
  image,
  imageAlt,
  children,
  imagePosition = "center",
}: PageIntroProps) {
  return (
    <section className="border-b border-[var(--line)] bg-[var(--surface)]">
      <div className="shell grid gap-8 py-8 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <h1 className="text-3xl font-extrabold leading-tight text-[var(--ink)] sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-[var(--ink-muted)]">{description}</p>
          {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-[var(--surface-muted)] lg:col-span-7">
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 58vw"
            style={{ objectPosition: imagePosition }}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
