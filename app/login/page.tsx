"use client";

import { useState } from "react";
import Link from "next/link";

const inputClass =
  "mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-200";

// TEMPORARY: sign-in isn't connected to the backend yet, so submitting only
// shows a notice. method="post" keeps the password out of the URL even if the
// form is submitted before JavaScript loads.
const LoginPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <div className="mt-28">
        <form
          method="post"
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8 space-y-6 border-black border-2"
        >
          <h1 className="text-3xl font-bold text-gray-800 text-center">
            Login
          </h1>
          <label className="block text-sm text-gray-700">
            Username or email
            <input
              className={inputClass}
              required
              type="text"
              name="usernameEmail"
              autoComplete="username"
            />
          </label>
          <label className="block text-sm text-gray-700">
            Password
            <input
              className={inputClass}
              required
              type="password"
              name="password"
              autoComplete="current-password"
            />
          </label>

          {submitted && (
            <p role="status" className="text-center text-sm text-yarrow-700">
              Sign-in isn&apos;t available yet.{" "}
              <Link href="/home" className="font-medium underline">
                Choose a demo portal
              </Link>{" "}
              instead.
            </p>
          )}

          <div className="text-center">
            <button
              type="submit"
              className="px-8 py-3 rounded-lg border border-gray-300 text-gray-900 font-medium hover:border-gray-400 transition"
            >
              Login
            </button>
            <Link
              href="/home"
              className="text-xs px-8 py-3 text-blue-700 font-light hover:text-blue-900"
            >
              need help?
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
