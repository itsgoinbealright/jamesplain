export default function Services() {
  const services = [
    'Bathroom Renovations',
    'Closet Organization Systems',
    'Custom Cabinetry',
    'Tile & Stone Work',
    'Lighting Design',
    'Project Management'
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-light text-gray-900 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive renovation services tailored to your needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-medium text-gray-900">{service}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}