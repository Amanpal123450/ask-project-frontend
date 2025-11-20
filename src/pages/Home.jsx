import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-10 max-w-xl text-center border border-gray-200">
        
        <h1 className="text-4xl font-extrabold text-indigo-600 mb-4">
          Frontend Developer Intern
        </h1>

        <p className="text-gray-600 text-lg">
          Use the navbar to <span className="font-semibold text-indigo-500">Register</span> or <span className="font-semibold text-indigo-500">Login</span>.
        </p>

        <p className="text-gray-500 mt-2">
          After login, go to the Dashboard to create and manage tasks easily.
        </p>

        <button className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-lg font-medium transition-all">
          Get Started
        </button>
      </div>
    </div>
  );
}
