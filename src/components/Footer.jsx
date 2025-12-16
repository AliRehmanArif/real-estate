import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0b1220] to-[#050914] text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-white">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600">
                <span className="text-lg font-bold">⚡</span>
              </div>
              <span className="text-xl font-semibold">Estate</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text.
            </p>
          </div>

          {/* Company links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#About" className="hover:text-white transition">
                  About us
                </a>
              </li>
              <li>
                <a href="#Contact" className="hover:text-white transition">
                  Contact us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Subscribe to our newsletter
            </h3>
            <p className="mb-4 text-sm text-gray-400">
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>
            <form className="flex w-full max-w-md overflow-hidden rounded-lg bg-[#0f172a]">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder-gray-500 outline-none"
              />
              <button
                type="submit"
                className="bg-blue-600 px-6 text-sm font-medium text-white hover:bg-blue-500 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-6 text-center text-sm text-gray-500">
          Copyright © 2024 © GreatStack. All Right Reserved.
        </div>
      </div>
    </footer>
  );
}
