"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSchools() {
      try {
        const res = await fetch("/api/getSchools");
        const data = await res.json();
        if (Array.isArray(data)) setSchools(data);
        else setSchools([]);
      } catch (err) {
        console.error("Error fetching schools:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSchools();
  }, []);

  if (loading) return <p className="p-6 text-center text-lg text-gray-600">Loading…</p>;

  return (
    <div
      className="min-h-screen bg-cover bg-center relative p-6 pt-28"
      style={{ backgroundImage: "url('/school.png')" }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <h1 className="text-white text-2xl font-bold tracking-wide">🏫 School App</h1>
          <div className="flex gap-4">
            <Link href="/">
              <button className="bg-green-500 hover:bg-green-600 transform hover:scale-105 transition-all duration-200 text-white px-5 py-2 rounded-lg shadow-md font-semibold">
                Home
              </button>
            </Link>
            <Link href="/addSchool">
              <button className="bg-blue-500 hover:bg-blue-600 transform hover:scale-105 transition-all duration-200 text-white px-5 py-2 rounded-lg shadow-md font-semibold">
                Add School
              </button>
            </Link>
          </div>
        </div>
      </nav>

      <h1 className="text-4xl font-extrabold text-center mb-10 text-white-800 drop-shadow-md">
        🏫 Schools List
      </h1>

      {schools.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No schools found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {schools.map((school) => (
            <div
              key={school.id}
              className="bg-white shadow-lg rounded-xl p-5 transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
            >
              {school.image && (
                <img
                  src={school.image}
                  alt={school.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}
              <h2 className="text-2xl font-semibold text-gray-800 mb-1">{school.name}</h2>
              <p className="text-gray-700 mb-1">{school.address}, {school.city}, {school.state}</p>
              <p className="text-gray-700 mb-1">📞 {school.contact}</p>
              <p className="text-gray-700">✉️ {school.email_id}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
