import Link from "next/link";

export default function Home() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen p-6 bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/school.png')", 
      }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div>

      <div className="relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-8 text-white drop-shadow-lg">
          School Management Mini Project
        </h1>

        <div className="space-x-4">
          <Link href="/addSchool">
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-lg transition transform hover:scale-105">
              Add School
            </button>
          </Link>

          <Link href="/showSchools">
            <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold shadow-lg transition transform hover:scale-105">
              Show Schools
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
