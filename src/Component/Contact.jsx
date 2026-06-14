import React from "react";
import { Upload, CheckCircle } from "lucide-react";

export default function PostProperty() {
  return (
    <section className="bg-[#fafafa] py-8">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F8F3EC] text-[#0B2B6A] text-xs font-medium">
            POST PROPERTY
          </span>

          <h1 className="mt-3 text-3xl lg:text-4xl font-bold text-[#0B2B6A]">
            List Your Property
          </h1>

          <p className="mt-2 text-slate-500">
            Reach verified buyers and tenants across India.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_280px] gap-5">

          {/* Left Side */}
          <div className="space-y-5">

            {/* Basic Details */}
            <div className="bg-white rounded-2xl border border-slate-100 p-5">

              <h2 className="text-lg font-semibold text-[#0B2B6A] mb-4">
                Basic Details
              </h2>

              <div className="grid md:grid-cols-2 gap-4">

                <input
                  type="text"
                  placeholder="Property Title"
                  className="h-11 px-3 rounded-xl border border-slate-200 outline-none"
                />

                <select className="h-11 px-3 rounded-xl border border-slate-200">
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Plot</option>
                  <option>Commercial</option>
                </select>

                <select className="h-11 px-3 rounded-xl border border-slate-200">
                  <option>Category</option>
                  <option>Buy</option>
                  <option>Rent</option>
                </select>

                <input
                  type="text"
                  placeholder="City"
                  className="h-11 px-3 rounded-xl border border-slate-200"
                />

                <input
                  type="text"
                  placeholder="Locality"
                  className="h-11 px-3 rounded-xl border border-slate-200"
                />

                <input
                  type="text"
                  placeholder="Price"
                  className="h-11 px-3 rounded-xl border border-slate-200"
                />

                <input
                  type="text"
                  placeholder="Area (Sq Ft)"
                  className="h-11 px-3 rounded-xl border border-slate-200"
                />

                <input
                  type="text"
                  placeholder="Bedrooms"
                  className="h-11 px-3 rounded-xl border border-slate-200"
                />

              </div>

              <textarea
                rows="4"
                placeholder="Property Description"
                className="w-full mt-4 p-3 rounded-xl border border-slate-200"
              />
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-2xl border border-slate-100 p-5">

              <h2 className="text-lg font-semibold text-[#0B2B6A] mb-4">
                Amenities
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

                {[
                  "Parking",
                  "Lift",
                  "Security",
                  "Power Backup",
                  "Gym",
                  "Garden",
                  "Pool",
                  "Club House",
                ].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-2 text-sm"
                  >
                    <input type="checkbox" />
                    {item}
                  </label>
                ))}

              </div>
            </div>

            {/* Upload */}
            <div className="bg-white rounded-2xl border border-slate-100 p-5">

              <h2 className="text-lg font-semibold text-[#0B2B6A] mb-4">
                Upload Photos
              </h2>

              <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 text-center">

                <Upload
                  size={28}
                  className="mx-auto text-[#0B2B6A]"
                />

                <p className="mt-3 text-sm text-slate-500">
                  Upload property images
                </p>

                <input
                  type="file"
                  multiple
                  className="mt-4 text-sm"
                />

              </div>
            </div>

            {/* Owner Details */}
            <div className="bg-white rounded-2xl border border-slate-100 p-5">

              <h2 className="text-lg font-semibold text-[#0B2B6A] mb-4">
                Contact Details
              </h2>

              <div className="grid md:grid-cols-2 gap-4">

                <input
                  type="text"
                  placeholder="Full Name"
                  className="h-11 px-3 rounded-xl border border-slate-200"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="h-11 px-3 rounded-xl border border-slate-200"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="h-11 px-3 rounded-xl border border-slate-200"
                />

                <input
                  type="text"
                  placeholder="WhatsApp Number"
                  className="h-11 px-3 rounded-xl border border-slate-200"
                />

              </div>
            </div>

            <button className="w-full h-11 rounded-xl bg-[#0B2B6A] text-white font-medium hover:bg-[#08245E] transition">
              Submit Property
            </button>

          </div>

          {/* Right Sidebar */}
          <div className="space-y-4">

            <div className="bg-white rounded-2xl border border-slate-100 p-5">

              <h3 className="font-semibold text-[#0B2B6A] mb-4">
                Benefits
              </h3>

              <div className="space-y-3">

                {[
                  "Free Listing",
                  "Verified Leads",
                  "No Hidden Charges",
                  "Expert Support",
                  "Faster Visibility",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm"
                  >
                    <CheckCircle
                      size={16}
                      className="text-green-500"
                    />
                    {item}
                  </div>
                ))}

              </div>
            </div>

            <div className="bg-[#0B2B6A] rounded-2xl p-5 text-white">

              <h3 className="font-semibold">
                Need Help?
              </h3>

              <p className="mt-2 text-sm text-blue-100">
                Our experts are here to assist you.
              </p>

              <button className="mt-4 bg-white text-[#0B2B6A] px-4 py-2 rounded-lg text-sm font-medium">
                Contact Support
              </button>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}