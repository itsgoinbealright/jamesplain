export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-light mb-8">Let's Work Together</h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Ready to transform your space? Get in touch to discuss your project.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-medium mb-4">Email</h3>
            <p className="text-gray-300">hello@yourcompany.com</p>
          </div>
          <div>
            <h3 className="text-xl font-medium mb-4">Phone</h3>
            <p className="text-gray-300">(555) 123-4567</p>
          </div>
        </div>
        
        <button className="bg-white text-gray-900 px-8 py-3 rounded-md hover:bg-gray-100 transition-colors">
          Start Your Project
        </button>
      </div>
    </section>
  )
}