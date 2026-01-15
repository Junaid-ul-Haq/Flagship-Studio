// app/page.tsx
import Link from "next/link";
import Image from "next/image";
export default function HomePage() {
  return (
    <main className="min-h-screen bg-black p-10 space-y-20">

      <section className="text-center">
        <h1 className="text-5xl font-extrabold mb-4 text-red-500">Flagship Media – Learn, Create & Produce With Professionals</h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Flagship Media is a creative learning and production hub where skills meet real-world experience. 
          We offer industry-focused courses and fully equipped studio spaces to help you learn, create, and grow in the digital world.
        </p>
        <p className="text-gray-300 text-lg mt-4 max-w-2xl mx-auto">
          Whether you want to learn a new digital skill, build a creative career, or book a professional studio, Flagship Media is your destination.
        </p>
      </section>

      {/* 🎓 Courses Section */}
      <section>
        <h2 className="text-4xl font-bold mb-6 text-center text-red-500">Professional Creative & Digital Courses at Flagship Media</h2>
        <p className="text-gray-300 text-center mb-8 max-w-3xl mx-auto">
          At Flagship Media, we offer career-oriented courses designed to match current industry standards. Our programs focus on practical learning, hands-on projects, and real skills.
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            "Graphic Designing",
            "UI / UX Design",
            "Web Development",
            "App Development",
            "Motion Graphics",
            "3D Designing & Modeling",
            "Digital Marketing",
            "Photography Basics",
            "Video Editing"
          ].map((course) => (
            <div key={course} className="border border-gray-300 p-6 rounded-xl shadow-lg hover:shadow-2xl transition flex flex-col justify-between">
              <div>
                <h3 className="font-semibold text-xl mb-2 text-red-500">{course}</h3>
                <p className="text-gray-300 text-sm">Learn {course} with hands-on projects and professional guidance.</p>
              </div>
            </div>
          ))}
        </div>

       <div className="flex justify-center mt-8">
  <Link href="/cources">
    <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full shadow-md transition">
      Explore All Programs
    </button>
  </Link>
</div>
      </section>

      {/* 🎥 Studio Booking Section */}
      <section>
        <h2 className="text-4xl font-bold mb-6 text-center text-red-500">Professional Studio Spaces for Content Creation</h2>
        <p className="text-gray-300 text-center mb-8 max-w-3xl mx-auto">
          Flagship Media provides fully equipped studios for creators, podcasters, brands, and professionals. Our studios are designed to deliver high-quality audio and video production.
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { name: "Infinity Room", desc: "Perfect for photoshoots, video shoots, and creative projects", image: "/infinity room.jpg" },
            { name: "Podcast Studio 1", desc: "Ideal for interviews and solo podcasts", image: "/studio 1 (3).jpg" },
            { name: "Podcast Studio 2", desc: "Designed for multi-guest podcast recording", image: "/studio 2 (2).jpg" }
          ].map((studio) => (
            <div key={studio.name} className="border border-gray-300 p-6 rounded-xl shadow-lg hover:shadow-2xl transition flex flex-col justify-between">
              <Image
                src={studio.image}
                alt={studio.name}
                width={300}
                height={200}
                className="rounded-lg mb-4 w-full h-auto"
              />
              <div>
                <h3 className="font-semibold text-xl mb-2 text-red-500">{studio.name}</h3>
                <p className="text-gray-300 text-sm">{studio.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
  <Link href="/studio">
    <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full shadow-md transition">
       Studios Details
    </button>
  </Link>
</div>
      </section>

      {/* 🚀 Why Choose Flagship Media */}
      <section>
        <h2 className="text-4xl font-bold mb-6 text-center text-red-500">Why Choose Flagship Media?</h2>
        <ul className="list-disc list-inside max-w-3xl mx-auto text-gray-300 space-y-2">
          <li>Industry-focused learning</li>
          <li>Practical & project-based courses</li>
          <li>Professional studio facilities</li>
          <li>Modern creative environment</li>
          <li>Suitable for students, creators & businesses</li>
        </ul>
        <p className="mt-6 text-center text-gray-300">
          At Flagship Media, we don’t just teach — we help you create, build, and grow.
        </p>
      </section>

    </main>
  );
}
