"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
} from "react";

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  style?: CSSProperties;
};

type GlassMap = {
  href: string;
  scale: number;
  width: number;
  height: number;
};

const mapCache = new Map<string, GlassMap>();

function convexSquircle(value: number) {
  return Math.pow(Math.max(0, 1 - Math.pow(1 - value, 4)), 0.25);
}

function signedDistanceRoundRect(
  x: number,
  y: number,
  halfWidth: number,
  halfHeight: number,
  radius: number,
) {
  const safeRadius = Math.min(radius, halfWidth, halfHeight);
  const qx = Math.abs(x) - (halfWidth - safeRadius);
  const qy = Math.abs(y) - (halfHeight - safeRadius);
  const ax = Math.max(qx, 0);
  const ay = Math.max(qy, 0);
  return Math.hypot(ax, ay) + Math.min(Math.max(qx, qy), 0) - safeRadius;
}

function buildGlassMap(width: number, height: number, radius: number): GlassMap {
  const canvasWidth = Math.max(1, Math.round(width));
  const canvasHeight = Math.max(1, Math.round(height));
  const cacheKey = `${canvasWidth}:${canvasHeight}:${Math.round(radius)}`;
  const cached = mapCache.get(cacheKey);
  if (cached) return cached;

  const bezel = Math.min(60, Math.max(8, Math.min(canvasWidth, canvasHeight) * 0.5));
  const thickness = 60;
  const refractiveIndex = 1.5;
  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const context = canvas.getContext("2d");

  if (!context) {
    return { href: "", scale: 0, width: canvasWidth, height: canvasHeight };
  }

  const halfWidth = canvasWidth / 2;
  const halfHeight = canvasHeight / 2;
  const dx = new Float32Array(canvasWidth * canvasHeight);
  const dy = new Float32Array(canvasWidth * canvasHeight);
  let maxDisplacement = 0;
  const sampleDistance = 1;
  const derivativeStep = 0.0008;

  for (let y = 0; y < canvasHeight; y += 1) {
    for (let x = 0; x < canvasWidth; x += 1) {
      const px = x - halfWidth + 0.5;
      const py = y - halfHeight + 0.5;
      const distance = -signedDistanceRoundRect(px, py, halfWidth, halfHeight, radius);
      let vx = 0;
      let vy = 0;

      if (distance >= 0 && distance < bezel) {
        const t = distance / bezel;
        const gx =
          signedDistanceRoundRect(px + sampleDistance, py, halfWidth, halfHeight, radius) -
          signedDistanceRoundRect(px - sampleDistance, py, halfWidth, halfHeight, radius);
        const gy =
          signedDistanceRoundRect(px, py + sampleDistance, halfWidth, halfHeight, radius) -
          signedDistanceRoundRect(px, py - sampleDistance, halfWidth, halfHeight, radius);
        const gradientLength = Math.hypot(gx, gy) || 1;
        const slope =
          ((convexSquircle(t + derivativeStep) - convexSquircle(t - derivativeStep)) /
            (2 * derivativeStep)) *
          (thickness / bezel);
        const theta1 = Math.atan(slope);
        const theta2 = Math.asin(Math.min(1, Math.sin(theta1) / refractiveIndex));
        const shift = thickness * Math.tan(theta1 - theta2);
        vx = -(gx / gradientLength) * shift;
        vy = -(gy / gradientLength) * shift;
      }

      const index = y * canvasWidth + x;
      dx[index] = vx;
      dy[index] = vy;
      maxDisplacement = Math.max(maxDisplacement, Math.hypot(vx, vy));
    }
  }

  const image = context.createImageData(canvasWidth, canvasHeight);
  const inverseDisplacement = maxDisplacement > 0 ? 1 / maxDisplacement : 0;

  for (let index = 0; index < canvasWidth * canvasHeight; index += 1) {
    image.data[index * 4] = 128 + dx[index] * inverseDisplacement * 127;
    image.data[index * 4 + 1] = 128 + dy[index] * inverseDisplacement * 127;
    image.data[index * 4 + 2] = 128;
    image.data[index * 4 + 3] = 255;
  }

  context.putImageData(image, 0, 0);
  const result = {
    href: canvas.toDataURL(),
    scale: maxDisplacement,
    width: canvasWidth,
    height: canvasHeight,
  };
  mapCache.set(cacheKey, result);
  return result;
}

function supportsSvgBackdropFilter() {
  if (typeof CSS === "undefined" || typeof navigator === "undefined") return false;
  return (
    CSS.supports("backdrop-filter", "url(#liquid-glass)") &&
    /Chrome|Chromium|Edg|CriOS/.test(navigator.userAgent)
  );
}

export function LiquidGlass({ as: Tag = "span", className = "", children, style, ...props }: Props) {
  const elementRef = useRef<HTMLElement | null>(null);
  const filterId = `liquid-glass-${useId().replace(/:/g, "")}`;
  const [map, setMap] = useState<GlassMap | null>(null);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const canUseFilter = supportsSvgBackdropFilter();
    setSupported(canUseFilter);
    if (!canUseFilter) return;

    let frame = 0;
    const rebuild = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const computed = window.getComputedStyle(element);
        const radius =
          Number.parseFloat(computed.borderTopLeftRadius) || Math.min(rect.width, rect.height) / 2;
        setMap(buildGlassMap(rect.width, rect.height, radius));
      });
    };

    rebuild();
    const observer = new ResizeObserver(rebuild);
    observer.observe(element);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const ready = supported && Boolean(map?.href);

  return (
    <>
      <Tag
        {...props}
        ref={elementRef}
        className={`liquid-glass ${ready ? "liquid-glass-ready" : ""} ${className}`.trim()}
        style={{
          ...style,
          ...(ready
            ? {
                backdropFilter: `url(#${filterId})`,
                WebkitBackdropFilter: `url(#${filterId})`,
              }
            : {}),
        }}
      >
        {children}
      </Tag>
      {ready && map && (
        <svg aria-hidden="true" className="liquid-glass-filter" width="0" height="0">
          <filter
            id={filterId}
            filterUnits="userSpaceOnUse"
            x="0"
            y="0"
            width={map.width}
            height={map.height}
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={map.href}
              x="0"
              y="0"
              width={map.width}
              height={map.height}
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={map.scale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="0.5" />
          </filter>
        </svg>
      )}
    </>
  );
}
