import Image from "next/image";

export default function FeaturedWork() {
  const projects = [
    { id: 1, src: "/project-1.jpg", alt: "Custom Kitchen Renovation" },
    { id: 2, src: "/project-2.jpg", alt: "Built-in Shelving System" },
    { id: 3, src: "/project-3.jpg", alt: "Outdoor Deck & Pergola" },
    { id: 4, src: "/project-4.jpg", alt: "Custom Furniture Piece" },
    { id: 5, src: "/project-5.jpg", alt: "Bathroom Storage Solution" },
    { id: 6, src: "/project-6.jpg", alt: "Studio Build" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Full-width scrollable gallery */}
        <div
          className="w-full overflow-x-auto"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          <div
            className="flex gap-6 pb-4 pr-6"
            style={{ width: "max-content" }}
          >
            {projects.map((project) => (
              <div key={project.id} className="flex-shrink-0">
                <div className="w-96 h-[75vh] md:h-[100vh] relative rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src={project.src}
                    alt={project.alt}
                    fill
                    className="object-cover"
                    sizes="384px"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
