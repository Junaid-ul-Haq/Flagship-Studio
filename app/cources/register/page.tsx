"use client";
import { useState } from "react";

export default function CourseRegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Course Registration Data:", formData);
    alert("Thank you for registering! We will contact you soon.");
    setFormData({ name: "", email: "", course: "", message: "" });
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="bg-gray-900 shadow-xl rounded-2xl max-w-2xl w-full p-8 md:p-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-red-500 mb-2">Course Registration</h1>
          <p className="text-gray-300">
            Fill out the form below to enroll in your desired course. Our team will contact you with the next steps.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-gray-300 font-medium mb-1" htmlFor="name">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none transition text-white"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-300 font-medium mb-1" htmlFor="email">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none transition text-white"
              required
            />
          </div>

          {/* Course Selection */}
          <div>
            <label className="block text-gray-300 font-medium mb-1" htmlFor="course">
              Select Course <span className="text-red-500">*</span>
            </label>
            <select
              name="course"
              id="course"
              value={formData.course}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none transition text-white"
              required
            >
              <option value="">-- Select a Course --</option>
              <option value="Graphic Designing">Graphic Designing</option>
              <option value="UI / UX Design">UI / UX Design</option>
              <option value="Web Development">Web Development</option>
              <option value="App Development">App Development</option>
              <option value="Motion Graphics">Motion Graphics</option>
              <option value="3D Designing & Modeling">3D Designing & Modeling</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Photography Basics">Photography Basics</option>
              <option value="Video Editing">Video Editing</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-300 font-medium mb-1" htmlFor="message">
              Additional Message
            </label>
            <textarea
              name="message"
              id="message"
              placeholder="Write any questions or notes..."
              value={formData.message}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-600 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none transition text-white"
              rows={4}
            />
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition transform hover:scale-105"
            >
              Enroll Now
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
