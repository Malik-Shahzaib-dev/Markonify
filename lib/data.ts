// services/data.ts
interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const servicesData: Service[] = [
  {
    id: 1,
    title: "Social Media Marketing",
    description: "Grow your brand with strategic social media campaigns and engagement.",
    icon: "https://picsum.photos/seed/social/300/300"
  },
  {
    id: 2,
    title: "SEO",
    description: "Improve your website's visibility and ranking on search engines.",
    icon: "https://picsum.photos/seed/seo/300/300"
  },
  {
    id: 3,
    title: "Web Development Services",
    description: "Custom websites built with modern technologies for optimal performance.",
    icon: "https://picsum.photos/seed/webdev/300/300"
  },
  {
    id: 4,
    title: "Branding",
    description: "Create a unique identity that resonates with your target audience.",
    icon: "https://picsum.photos/seed/branding/300/300"
  },
  {
    id: 5,
    title: "Video Editing",
    description: "Professional video editing services to enhance your visual content.",
    icon: "https://picsum.photos/seed/video/300/300"
  },
  {
    id: 6,
    title: "Event Planning",
    description: "Plan and execute memorable events tailored to your specific needs.",
    icon: "https://picsum.photos/seed/event/300/300"
  }
];

export default servicesData;