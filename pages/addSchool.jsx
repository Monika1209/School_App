"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import Link from "next/link";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });

    const res = await fetch("/api/addSchool", {
      method: "POST",
      body: formData
    });

    const result = await res.json();
    setMessage(result.message || result.error);
  };

  return (
     <div
      className="min-h-screen bg-cover bg-center relative p-6 pt-20"
      style={{ backgroundImage: "url('/school.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <nav className="fixed top-0 left-0 w-full bg-black shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-white text-xl font-bold">School App</h1>
          <div className="flex gap-3">
            <Link href="/">
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                Home
              </button>
            </Link>
            <Link href="/showSchools">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                Show Schools
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="w-full max-w-2xl mx-auto bg-black rounded-2xl shadow-xl p-8 mt-6">
        <h2 className="text-3xl font-extrabold text-center text-white mb-6">
          🏫 Add a New School
        </h2>

        {message && (
          <p className="mb-4 text-center text-green-500 font-medium">{message}</p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-white mb-1">School Name</label>
            <input
              {...register("name", { required: "School name is required" })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter school name"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-1">Address</label>
            <input
              {...register("address", { required: "Address is required" })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter school address"
            />
            {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-white mb-1">City</label>
              <input
                {...register("city", { required: "City is required" })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Enter city"
              />
              {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-white mb-1">State</label>
              <input
                {...register("state", { required: "State is required" })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Enter state"
              />
              {errors.state && <p className="text-red-500 text-sm">{errors.state.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-1">Contact Number</label>
            <input
              type="text"
              {...register("contact", { 
                required: "Contact number is required", 
                pattern: { value: /^[0-9]{10}$/, message: "Enter a valid 10-digit number" }
              })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter contact number"
            />
            {errors.contact && <p className="text-red-500 text-sm">{errors.contact.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-1">Email Address</label>
            <input
              type="email"
              {...register("email_id", { required: "Valid email is required" })}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter email address"
            />
            {errors.email_id && <p className="text-red-500 text-sm">{errors.email_id.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-1">Upload School Image</label>
            <input
              type="file"
              {...register("image", { required: "Image is required" })}
              className="w-full p-2 border rounded-lg bg-gray cursor-pointer"
            />
            {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:opacity-90 transition"
            >
              ➕ Add School
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
