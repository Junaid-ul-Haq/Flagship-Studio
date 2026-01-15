"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  studio: string;
  date: string;
  time: string;
  message: string;
}

export default function StudioBookingForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    studio: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Studio Booking Data:", formData);

    alert(
      "Your studio booking request has been sent! We will contact you soon."
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      studio: "",
      date: "",
      time: "",
      message: "",
    });
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl max-w-4xl w-full p-8 md:p-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Studio Booking
          </h1>
          <p className="text-gray-600">
            Book your preferred studio space easily. Fill out the form below and
            our team will confirm your booking.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="0300-0000000"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
              required
            />
          </div>

          {/* Studio Selection */}
          <div>
            <label className="block text-gray-700 font-medium mb-3">
              Select Studio <span className="text-red-500">*</span>
            </label>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {["Infinity Room", "Podcast Studio 1", "Podcast Studio 2"].map(
                (studio) => (
                  <label
                    key={studio}
                    className={`flex items-center gap-3 border px-4 py-4 rounded-lg cursor-pointer transition justify-center
                      ${
                        formData.studio === studio
                          ? "border-green-600 bg-green-50"
                          : "border-gray-300 hover:border-green-500"
                      }`}
                  >
                    <input
                      type="radio"
                      name="studio"
                      value={studio}
                      checked={formData.studio === studio}
                      onChange={handleChange}
                      className="accent-green-600"
                      required
                    />
                    <span className="text-gray-800 font-medium">
                      {studio}
                    </span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
                required
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Additional Message
            </label>
            <textarea
              name="message"
              rows={4}
              placeholder="Any special requests or notes..."
              value={formData.message}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition transform hover:scale-105"
          >
            Book Studio
          </button>
        </form>
      </div>
    </main>
  );
}
