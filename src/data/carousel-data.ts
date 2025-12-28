export interface CarouselItem {
  image: string;
  name: string;
  role: string;
  description: string;
  url: string;
}

export const carouselData: CarouselItem[] = [
  {
    image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    name: "Michael Brown",
    role: "Backend Engineer",
    description:
      "Backend engineer with strong experience in APIs, databases, and scalable server-side architectures.",
    url: "https://linkedin.com",
  },
  {
    image: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
    name: "Jane Smith",
    role: "Product Designer",
    description:
      "Product designer focused on user experience, motion design, and scalable design systems for modern web applications.",
    url: "https://linkedin.com",
  },
  {
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    name: "Laura Gómez",
    role: "QA Engineer",
    description:
      "Quality assurance engineer specialized in automated testing, ensuring product stability and reliability across releases.",
    url: "https://linkedin.com",
  },
  {
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    name: "John Doe",
    role: "Frontend Engineer",
    description:
      "Frontend engineer specialized in React, animations, and interactive UI components with a strong focus on UX and performance.",
    url: "https://linkedin.com",
  },
];
