import Image from 'next/image'

export default function ProjectCard({ project }) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-square relative overflow-hidden rounded-lg mb-4">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <h3 className="text-xl font-medium text-gray-900 mb-2">{project.title}</h3>
      <p className="text-gray-600">{project.description}</p>
    </div>
  )
}