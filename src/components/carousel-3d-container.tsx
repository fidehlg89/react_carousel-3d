// src/components/Carousel3DContainer.tsx
import { v4 as uuidv4 } from "uuid";
import { carouselData } from "../data/carousel-data";
import Card from "./card";
import Carousel3D from "./carousel-3d";

const Carousel3DContainer = () => {
  const cards = carouselData.map((item) => ({
    key: uuidv4(),
    content: (
      <Card
        image={item.image}
        title={item.name}
        subtitle={item.role}
        description={item.description}
        url={item.url}
      />
    ),
  }));

  return (
    <Carousel3D
      items={cards}
      width={220}
      radius={160}
      initialSpeed={12000}
    />
  );
};

export default Carousel3DContainer;
