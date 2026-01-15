// app/courses/page.tsx
import Link from "next/link";
export default function CoursesPage() {
  const courses = [
    {
      name: "Graphic Designing",
      desc: "Learn the fundamentals of design, color theory, and Adobe tools to create stunning visuals.",
    },
    {
      name: "UI / UX Design",
      desc: "Master user interface and user experience design to build intuitive and attractive digital products.",
    },
    {
      name: "Web Development",
      desc: "Learn to build modern, responsive websites using HTML, CSS, JavaScript, and popular frameworks.",
    },
    {
      name: "App Development",
      desc: "Create mobile applications for iOS and Android with hands-on coding experience.",
    },
    {
      name: "Motion Graphics",
      desc: "Bring designs to life with animations, video graphics, and creative storytelling.",
    },
    {
      name: "3D Designing & Modeling",
      desc: "Learn 3D modeling, rendering, and visualization for creative projects and product design.",
    },
    {
      name: "Digital Marketing",
      desc: "Master SEO, social media marketing, and paid campaigns to grow online presence effectively.",
    },
    {
      name: "Photography Basics",
      desc: "Learn the essentials of photography, composition, lighting, and camera techniques.",
    },
    {
      name: "Video Editing",
      desc: "Edit professional videos using modern tools and techniques for YouTube, social media, and more.",
    },
  ];

  return (
    <main className="p-10 space-y-16">
      <section className="text-center">
        <h1 className="text-5xl font-bold mb-4 text-red-500">Professional Creative & Digital Courses</h1>
        <p className="text-gray-300 max-w-3xl mx-auto">
          At Flagship Media, we offer career-oriented courses designed to match current industry standards. 
          Our programs focus on practical learning, hands-on projects, and real skills. Each course is taught by experienced professionals.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {courses.map((course) => (
          <div key={course.name} className="border border-gray-300 p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
            <h2 className="text-2xl font-semibold mb-2 text-red-500">{course.name}</h2>
            <p className="text-gray-300">{course.desc}</p>
          </div>
        ))}
      </section>

      <section className="text-center mt-10">
  <Link href="/cources/register">
  <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-full shadow-md transition">
    Explore All Programs
  </button>
</Link>
</section>

    </main>
  );
}
