import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

// NOTE: This is a global variable to avoid creating multiple instances of PrismaClient
// In production, you should use a connection pool or a singleton pattern
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Initialize Prisma client with error handling
let prisma: PrismaClient;

if (connectionString) {
  try {
    const pool = new Pool({ connectionString });
    const adapter = new PrismaPg(pool);
    prisma =
      globalForPrisma.prisma ??
      new PrismaClient({
        adapter,
      });
    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prisma = prisma;
    }
  } catch (error) {
    console.error("Failed to initialize Prisma:", error);
    // Fallback: create a basic PrismaClient without adapter
    prisma = globalForPrisma.prisma ?? new PrismaClient();
  }
} else {
  // Fallback if no DATABASE_URL
  prisma = globalForPrisma.prisma ?? new PrismaClient();
}

async function getCourseRegistrations() {
  try {
    if (!connectionString) {
      console.error("DATABASE_URL is not set");
      return [];
    }
    return await prisma.courseRegistration.findMany({
      orderBy: { createdAt: 'desc' }
    });
  } catch (error: any) {
    console.error("Error fetching course registrations:", error);
    // Return empty array to prevent page crash
    return [];
  }
}

async function getStudioBookings() {
  try {
    if (!connectionString) {
      console.error("DATABASE_URL is not set");
      return [];
    }
    return await prisma.studioBooking.findMany({
      orderBy: { createdAt: 'desc' }
    });
  } catch (error: any) {
    console.error("Error fetching studio bookings:", error);
    // Return empty array to prevent page crash
    return [];
  }
}

export default async function AdminPanel() {
  const [courses, studios] = await Promise.all([
    getCourseRegistrations(),
    getStudioBookings()
  ]);

  return (
    <main className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-red-500 mb-2">
            Admin Panel
          </h1>
          <p className="text-gray-400">
            Manage course registrations and studio bookings
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold text-green-400 mb-2">
              Course Registrations
            </h3>
            <p className="text-3xl font-bold text-white">{courses.length}</p>
            <p className="text-gray-400 text-sm">Total registrations</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h3 className="text-xl font-semibold text-blue-400 mb-2">
              Studio Bookings
            </h3>
            <p className="text-3xl font-bold text-white">{studios.length}</p>
            <p className="text-gray-400 text-sm">Total bookings</p>
          </div>
        </div>

        {/* Course Registrations Section */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-6 text-red-500 flex items-center gap-2">
            <span>📚</span> Course Registrations
          </h2>

          {courses.length === 0 ? (
            <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
              <p className="text-gray-400">No course registrations yet</p>
            </div>
          ) : (
            <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-700">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Course</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Message</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {courses.map((course) => (
                      <tr key={course.id} className="hover:bg-gray-750">
                        <td className="px-6 py-4 text-sm text-white">{course.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">{course.email}</td>
                        <td className="px-6 py-4 text-sm text-white font-medium">{course.course}</td>
                        <td className="px-6 py-4 text-sm text-gray-300 max-w-xs truncate">
                          {course.message || "No message"}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400">
                          {new Date(course.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Studio Bookings Section */}
        <section>
          <h2 className="text-2xl font-semibold mb-6 text-red-500 flex items-center gap-2">
            <span>🎬</span> Studio Bookings
          </h2>

          {studios.length === 0 ? (
            <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
              <p className="text-gray-400">No studio bookings yet</p>
            </div>
          ) : (
            <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-700">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Email</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Phone</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Studio</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Date</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Time</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Message</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {studios.map((studio) => (
                      <tr key={studio.id} className="hover:bg-gray-750">
                        <td className="px-6 py-4 text-sm text-white">{studio.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">{studio.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">{studio.phone}</td>
                        <td className="px-6 py-4 text-sm text-white font-medium">{studio.studio}</td>
                        <td className="px-6 py-4 text-sm text-gray-300">
                          {new Date(studio.date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-300">{studio.time}</td>
                        <td className="px-6 py-4 text-sm text-gray-300 max-w-xs truncate">
                          {studio.message || "No message"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
