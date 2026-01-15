// app/studio/page.tsx
import Link from "next/link";
import Image from "next/image";

export default function StudioPage() {
  const studios = [
    {
      name: "Infinity Room",
      desc: "Perfect for photoshoots, video shoots, and creative projects. Equipped with professional lighting, backdrops, and camera setups.",
      image: "/infinity room.jpg",
      features: [
        "High-quality lighting setups",
        "Customizable backdrops",
        "Spacious area for creative shoots",
        "Tripods, props, and accessories available",
      ],
    },
    {
      name: "Podcast Studio 1",
      desc: "Ideal for solo podcasts, interviews, and voice recording. Designed for clear audio and professional recording quality.",
      image: "/studio 1 (3).jpg",
      features: [
        "Soundproof environment",
        "Professional microphones",
        "Audio mixing equipment",
        "Comfortable seating for guests",
      ],
    },
    {
      name: "Podcast Studio 2",
      desc: "Designed for multi-guest podcast recording and small panel discussions. Perfect for collaborative audio content creation.",
      image: "/studio 2 (2).jpg",
      features: [
        "Multi-guest seating arrangement",
        "High-quality microphones and headphones",
        "Mixer and soundboard setup",
        "Soundproofed for crystal-clear audio",
      ],
    },
  ];

  return (
    <main className="p-10 space-y-16">
      {/* Header Section */}
      <section className="text-center">
        <h1 className="text-5xl font-bold mb-4 text-red-500">
          Professional Studio Spaces at Flagship Media
        </h1>
        <p className="text-gray-300 max-w-3xl mx-auto">
          Flagship Media provides fully equipped studios for creators, podcasters, brands, and professionals. Our studios are designed to deliver high-quality audio and video production. Choose the right space for your project and book it easily.
        </p>
      </section>

      {/* Studios in Vertical Stack */}
      <section className="flex flex-col gap-8 max-w-7xl mx-auto">
        {studios.map((studio) => (
          <div
            key={studio.name}
            className="border border-gray-300 p-8 rounded-xl shadow-lg hover:shadow-2xl transition"
          >
            <Image
              src={studio.image}
              alt={studio.name}
              width={600}
              height={300}
              className="rounded-lg mb-4 w-full h-auto"
            />
            <h2 className="text-2xl font-semibold mb-3 text-red-500">{studio.name}</h2>
            <p className="text-gray-300 mb-3">{studio.desc}</p>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              {studio.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Book Studio Button */}
      <section className="text-center mt-10">
        <Link href="/studio/book">
          <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full shadow-md transition">
            Book Your Studio
          </button>
        </Link>
      </section>
    </main>
  );
}
