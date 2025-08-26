import ProjectCard from './ProjectCard'

export default function PortfolioGrid() {
  const projects = [
    {
      id: 1,
      title: 'Two Bathroom & Closet Renovation',
      image: '/project-1.jpg',
      description: 'Complete transformation of two bathrooms and walk-in closet'
    }
  ]

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}