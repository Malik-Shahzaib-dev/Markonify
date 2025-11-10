// app/services/[id]/page.tsx
import servicesData from "../../../../lib/data"; // Adjust path as needed
import { notFound } from "next/navigation";

interface ServicePageProps {
  params: {
    id: string;
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = servicesData.find((s) => s.id.toString() === params.id);

  if (!service) {
    notFound(); // Show 404 if ID not found
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{service.title}</h1>
      <img
        src={service.icon.trim()} // .trim() fixes trailing spaces in your URL
        alt={service.title}
        className="w-32 h-32 object-cover rounded mb-4"
      />
      <p className="text-lg text-gray-700">{service.description}</p>
    </div>
  );
}

// Optional: Generate static params for SSG (improves performance & SEO)
export async function generateStaticParams() {
  return servicesData.map((service) => ({
    id: service.id.toString(),
  }));
}
