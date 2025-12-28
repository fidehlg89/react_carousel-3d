// src/components/Carousel3D.tsx
import React, { useEffect, useState, type JSX } from "react";
import { animated, useSpring } from "@react-spring/web";

interface CarouselElement {
  key: string;
  content: JSX.Element;
}

interface Carousel3DProps {
  items: CarouselElement[];
  width?: number;
  radius?: number;
  initialSpeed?: number;
}

const Carousel3D: React.FC<Carousel3DProps> = ({
  items,
  width = 250,
  radius,
  initialSpeed = 14000,
}) => {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const responsiveWidth = windowWidth < 640 ? 180 : width;
  const responsiveRadius =
    windowWidth < 640
      ? Math.max(120, (items.length * (responsiveWidth + 30)) / (2 * Math.PI))
      : radius ??
        Math.max(150, (items.length * (responsiveWidth + 50)) / (2 * Math.PI));

  const height = 400;
  const angleStep = 360 / items.length;

  const [{ angle }, api] = useSpring(() => ({
    from: { angle: 0 },
    to: { angle: -360 },
    loop: true,
    config: { duration: initialSpeed },
  }));

  useEffect(() => {
    api.start({
      from: { angle: 0 },
      to: { angle: -360 },
      loop: true,
      config: { duration: initialSpeed },
    });
  }, [api, initialSpeed]);

  return (
    <div
      className="relative flex items-center justify-center w-full"
      style={{ perspective: "1000px", height }}
    >
      {items.map((item, index) => (
        <animated.div
          key={item.key}
          className="absolute top-0 rounded-xl overflow-hidden ld:shadow-lg cursor-pointer"
          style={{
            width: responsiveWidth,
            height,
            transform: angle.to((a) => {
              const current = angleStep * index + a;
              const rad = (current * Math.PI) / 180;
              const x = responsiveRadius * Math.sin(rad);
              const z = responsiveRadius * Math.cos(rad);
              const scale =
                0.85 + 0.15 * ((z + responsiveRadius) / (2 * responsiveRadius));

              return `translateX(${x}px) translateZ(${z}px) scale(${scale})`;
            }),
            opacity: angle.to((a) => {
              const current = angleStep * index + a;
              const rad = (current * Math.PI) / 180;
              const z = responsiveRadius * Math.cos(rad);
              return (
                0.85 + 0.15 * ((z + responsiveRadius) / (2 * responsiveRadius))
              );
            }),
            zIndex: angle.to((a) => {
              const current = angleStep * index + a;
              const rad = (current * Math.PI) / 180;
              return Math.round(responsiveRadius * Math.cos(rad));
            }),
          }}
        >
          {item.content}
        </animated.div>
      ))}
    </div>
  );
};

export default Carousel3D;
