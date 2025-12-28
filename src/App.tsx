import Carousel3DContainer from "./components/carousel-3d-container";

export default function App() {
  return (
    <div className="flex flex-col justify-center items-center">
      <h1 className="uppercase text-secondary text-3xl font-semibold">
        CAROUSEL 3D
      </h1>
      <div className="relative mt-20">
        <Carousel3DContainer />
      </div>
    </div>
  );
}
