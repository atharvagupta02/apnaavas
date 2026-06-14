import React from "react";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
  } from "react-icons/fa";
import logo from "./photos/logo.png";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr_1.1fr] gap-10">

          {/* Brand */}
          <div>

            <div className="flex items-center gap-3 mb-8">
              <img
                src={logo}
                alt="Apna Aavaas"
                className="h-12 w-auto"
              />

              <h2 className="text-3xl font-bold text-[#0B2B6A]">
                Apna Aavaas
              </h2>
            </div>

            <p className="text-slate-500 leading-9 max-w-sm">
              India's most trusted property discovery
              and verification platform. We bring
              transparency, trust and technology
              to real estate.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-8">
  <a className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#0B2B6A] hover:text-white transition">
    <FaInstagram />
  </a>

  <a className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#0B2B6A] hover:text-white transition">
    <FaLinkedinIn />
  </a>

  <a className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#0B2B6A] hover:text-white transition">
    <FaFacebookF />
  </a>

  <a className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#0B2B6A] hover:text-white transition">
    <FaYoutube />
  </a>
</div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-xl text-slate-900 mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4 text-slate-500">
              <li><a href="/buy">Buy</a></li>
              <li><a href="/rent">Rent</a></li>
              <li><a href="/commercial">Commercial</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-xl text-slate-900 mb-6">
              Resources
            </h3>

            <ul className="space-y-4 text-slate-500">
              <li>Blog</li>
              <li>Guides</li>
              <li>FAQ</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h3 className="font-semibold text-xl text-slate-900 mb-6">
              For Partners
            </h3>

            <ul className="space-y-4 text-slate-500">
              <li>Partner With Us</li>
              <li>Builder Registration</li>
              <li>Agent Registration</li>
              <li>List Your Property</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-xl text-slate-900 mb-6">
              Support
            </h3>

            <ul className="space-y-4 text-slate-500">
              <li>Help Center</li>
              <li>Live Chat</li>
              <li>Email Support</li>
              <li>Report an Issue</li>
            </ul>
          </div>



        </div>

        {/* Bottom Bar */}

        <div className="border-t border-slate-100 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm text-slate-500">
            © 2026 Apna Aavaas. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>

        </div>

      </div>
    </footer>
  );
}