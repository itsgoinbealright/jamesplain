import Image from 'next/image'

export default function VisualBreak({ src, alt = "Visual break" }) {
  return (
    <section className="w-full h-[75vh] md:h-[70vh] lg:h-screen relative overflow-hidden bg-blue-900">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="100vw"
        priority={false}
      />
    </section>
  )
}