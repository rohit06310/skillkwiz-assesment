"use client";

import Image from "next/image";
import Link from "next/link";

export default function LoginSection() {
  return (
    <section className="bg-[#000c2a] py-8 sm:py-10">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-xl md:flex-row">
          <div className="relative flex min-h-[320px] items-end overflow-hidden bg-[#edf5fb] p-8 md:min-h-[420px] md:w-1/2">
            <Image
              src="/images/aboutpage/about_who_we_are-1.png"
              alt="Colleagues joining hands around a shared goal"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#00418d]/80 via-[#00418d]/10 to-transparent" />
            <h2 className="relative z-10 max-w-sm text-3xl font-bold leading-tight text-white">
              Make your skills visible.
            </h2>
          </div>

          <div className="flex items-center bg-[#00418d] p-8 md:w-1/2">
            <div className="w-full">
              <h2 className="mb-6 text-xl font-bold text-white">
                Sign in to SkillKwiz
              </h2>

              <form
                className="space-y-4"
                onSubmit={(event) => event.preventDefault()}
              >
                <label className="sr-only" htmlFor="home-email">
                  Email
                </label>
                <input
                  id="home-email"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  className="w-full rounded-md bg-gray-100 p-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                <label className="sr-only" htmlFor="home-password">
                  Password
                </label>
                <input
                  id="home-password"
                  type="password"
                  placeholder="Password"
                  autoComplete="current-password"
                  className="w-full rounded-md bg-gray-100 p-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                <button
                  type="submit"
                  className="w-full rounded-md bg-[#f73e5d] p-3 font-medium text-white transition-colors hover:bg-[#dc2949] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Sign In
                </button>
              </form>

              <p className="mt-5 text-center text-sm text-white">
                New to SkillKwiz?{" "}
                <Link
                  href="/services?signup=true"
                  className="font-semibold text-white underline decoration-white/70 underline-offset-4 hover:text-[#f6c648] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
