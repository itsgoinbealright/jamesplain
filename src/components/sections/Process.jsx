export default function Process() {
  const steps = [
    { title: 'Consultation', desc: 'We begin with understanding your vision, needs, and budget.' },
    { title: 'Design & Planning', desc: 'Detailed planning and design development with your input at every step.' },
    { title: 'Expert Execution', desc: 'Skilled craftsmanship and project management from start to finish.' },
    { title: 'Final Walkthrough', desc: 'Ensuring every detail meets our high standards and your expectations.' }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-light text-gray-900 mb-4">Our Process</h2>
          <p className="text-gray-600">How we bring your vision to life</p>
        </div>
        
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={index} className={`${index < steps.length - 1 ? 'border-l-2 border-gray-200' : ''} pl-8 pb-8`}>
              <h3 className="text-2xl font-medium text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}