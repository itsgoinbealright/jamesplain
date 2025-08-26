import PortfolioGrid from '../../components/portfolio/PortfolioGrid'

export default function Portfolio() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-light text-gray-900 mb-4">Our Portfolio</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A collection of our finest renovation projects
          </p>
        </div>
        <PortfolioGrid />
      </div>
    </div>
  )
}