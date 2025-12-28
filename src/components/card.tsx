import React, { useState } from "react";
import { animated, useSpring } from "react-spring";

export type CardProps = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  url: string;
};

const IMAGE_HEIGHT = 220; // altura fija para todas las imágenes

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  description,
  image,
  url,
}) => {
  const [hovered, setHovered] = useState(false);

  const spring = useSpring({
    boxShadow: hovered
      ? "0 22px 32px rgba(0,0,0,0.25)"
      : "0 6px 14px rgba(0,0,0,0.12)",
    transform: hovered ? "translateY(-2px)" : "translateY(0px)",
  });

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block focus:outline-none"
      aria-label={`Go to ${title}`}
    >
      <animated.div
        className="flex flex-col bg-white rounded-2xl overflow-hidden cursor-pointer h-full"
        style={spring}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* IMAGE */}
        <div
          className="w-full overflow-hidden bg-gray-100"
          style={{ height: IMAGE_HEIGHT }}
        >
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        </div>

        {/* CONTENT */}
        <div className="flex flex-col gap-3 p-5 text-sm h-full">
          <div>
            <h3 className="font-semibold text-blue-600 leading-tight">
              {title}
            </h3>
            <p className="text-gray-500 text-xs">{subtitle}</p>
          </div>

          <p className="text-gray-700 text-xs leading-relaxed line-clamp-4">
            {description}
          </p>
        </div>
      </animated.div>
    </a>
  );
};

export default Card;
