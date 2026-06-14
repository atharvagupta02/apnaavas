import React from "react";
import {
  ShieldCheck,
  UserRound,
  MapPin,
  Headphones,
  Search,
  ChevronDown,
  Bell,
} from "lucide-react";
import {

    BadgeIndianRupee,
    FileText,

    ChevronRight,
  } from "lucide-react";
import commercial from "./photos/commercial.avif";
const commercialBenefits = [
    {
      icon: ShieldCheck,
      title: "Verified Spaces",
      desc: "Every property goes through a strict verification process.",
    },
    {
      icon: BadgeIndianRupee,
      title: "No Brokerage",
      desc: "Deal directly with owners. No hidden charges.",
    },
    {
      icon: FileText,
      title: "Legal Assistance",
      desc: "Complete support for all legal documentation.",
    },
    {
      icon: MapPin,
      title: "Prime Locations",
      desc: "Handpicked commercial spaces in the best locations.",
    },
    {
      icon: UserRound,
      title: "Expert Guidance",
      desc: "Our real estate experts are here to help you.",
    },
    {
      icon: Headphones,
      title: "End to End Support",
      desc: "From shortlisting to possession, we help you.",
    },
  ];
  
  const commercialCategories = [
    {
      title: "Office Spaces",
      desc: "For teams of all sizes",
      image: "/office.jpg",
    },
    {
      title: "Retail Shops",
      desc: "High street to mall spaces",
      image: "/shop.jpg",
    },
    {
      title: "Showrooms",
      desc: "Showcase your brand",
      image: "/showroom.jpg",
    },
    {
      title: "Warehouses",
      desc: "Storage & logistics spaces",
      image: "/warehouse.jpg",
    },
    {
      title: "Co-working Spaces",
      desc: "Flexible work environments",
      image: "/coworking.jpg",
    },
    {
      title: "Industrial Plots",
      desc: "For factories & industries",
      image: "/industrial.jpg",
    },
  ];
const Feature = ({ icon, title, text }) => (
  <div className="flex items-center gap-3">
    <div className="w-12 h-12 rounded-xl bg-[#F8F3EC] flex items-center justify-center text-[#0B2B6A]">
      {icon}
    </div>

    <div>
      <h4 className="font-semibold text-[#0B2B6A] text-sm">
        {title}
      </h4>

      <p className="text-sm text-slate-500">
        {text}
      </p>
    </div>
  </div>
);

export default function CommercialHero() {
  return (
    <>
        <section className="relative min-h-[760px] overflow-hidden">

{/* Background Image */}
<div
className="absolute inset-0 bg-cover bg-center"
style={{
backgroundImage: `url(${commercial})`,
}}
>
  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/10" />
</div>

<div className="relative z-10 max-w-7xl mx-auto px-6 pt-16">

  {/* Breadcrumb */}
  <div className="text-sm text-slate-500 mb-8">
    Home <span className="mx-2">›</span> Commercial
  </div>

  {/* Content */}
  <div className="max-w-2xl">

    <span className="inline-flex px-4 py-2 rounded-full bg-[#F8F3EC] text-[#C5A88A] text-sm font-medium mb-6 uppercase tracking-wide">
      Commercial Spaces
    </span>

    <h1 className="text-6xl lg:text-7xl font-bold leading-[1.05] text-[#0B2B6A]">
      Find the right
      <br />
      space for your
      <br />
      <span className="text-[#C5A88A]">
        business.
      </span>
    </h1>

    <p className="mt-8 text-xl text-slate-600 max-w-xl leading-relaxed">
      Discover offices, shops, showrooms,
      warehouses and plots for rent or lease.
    </p>

    {/* Features */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

      <Feature
        icon={<ShieldCheck size={20} />}
        title="100% Verified"
        text="Verified"
      />

      <Feature
        icon={<UserRound size={20} />}
        title="No Brokerage"
        text="On Commercial"
      />

      <Feature
        icon={<MapPin size={20} />}
        title="Best Locations"
        text="Across India"
      />

      <Feature
        icon={<Headphones size={20} />}
        title="Expert Support"
        text="Always There"
      />

    </div>
  </div>

  {/* Search Card */}
  <div className="mt-16 bg-white rounded-[32px] shadow-xl border border-slate-100 p-6">

    {/* Tabs */}
    <div className="flex gap-3 mb-6">

      <button className="h-12 px-8 rounded-xl border border-slate-200 font-medium">
        Buy
      </button>

      <button className="h-12 px-8 rounded-xl bg-[#0B2B6A] text-white font-medium">
        Rent
      </button>

      <button className="h-12 px-8 rounded-xl border border-slate-200 font-medium">
        Lease
      </button>

    </div>

    {/* Filters */}
    <div className="grid lg:grid-cols-6 gap-4">

      <div className="border rounded-xl h-14 px-4 flex items-center">
        <input
          type="text"
          placeholder="Enter City, Locality or Project"
          className="w-full outline-none"
        />
      </div>

      <button className="border rounded-xl h-14 px-4 flex items-center justify-between">
        Commercial Type
        <ChevronDown size={18} />
      </button>

      <button className="border rounded-xl h-14 px-4 flex items-center justify-between">
        Property Type
        <ChevronDown size={18} />
      </button>

      <button className="border rounded-xl h-14 px-4 flex items-center justify-between">
        Budget Range
        <ChevronDown size={18} />
      </button>

      <button className="border rounded-xl h-14 px-4 flex items-center justify-between">
        Area (sq ft)
        <ChevronDown size={18} />
      </button>

      <button className="bg-[#0B2B6A] text-white rounded-xl h-14 flex items-center justify-center gap-2 font-medium">
        <Search size={18} />
        Search
      </button>

    </div>
  </div>

</div>
</section>


<div className="mt-24">

  {/* Heading */}
  <div className="text-center mb-14">
    <p className="text-sm uppercase tracking-[0.15em] text-slate-400">
      Why Choose Apna Aavaas Commercial?
    </p>

    <h2 className="mt-3 text-4xl font-bold text-[#0B2B6A]">
      A platform built for business needs
    </h2>

    <div className="w-16 h-1 bg-[#C5A88A] rounded-full mx-auto mt-4"></div>
  </div>

  {/* Benefits */}
  <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-5">

    {commercialBenefits.map((item, index) => (
      <div
        key={index}
        className="bg-white border border-slate-100 rounded-3xl p-6 text-center hover:shadow-lg transition"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#F8F3EC] flex items-center justify-center mx-auto mb-4">
          <item.icon
            size={24}
            className="text-[#0B2B6A]"
          />
        </div>

        <h3 className="font-semibold text-slate-900">
          {item.title}
        </h3>

        <p className="text-sm text-slate-500 mt-3">
          {item.desc}
        </p>
      </div>
    ))}

  </div>

  {/* Categories */}
  <div className="mt-20">

    <h3 className="text-center text-2xl font-bold text-[#0B2B6A] mb-10">
      EXPLORE COMMERCIAL CATEGORIES
    </h3>

    <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-5">

      {commercialCategories.map((item, index) => (
        <div
          key={index}
          className="bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xl transition"
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-44 object-cover"
          />

          <div className="p-4">
            <h4 className="font-semibold text-slate-900">
              {item.title}
            </h4>

            <p className="text-sm text-slate-500 mt-1">
              {item.desc}
            </p>
          </div>
        </div>
      ))}

    </div>

    <div className="flex justify-end mt-8">
      <button className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#0B2B6A] hover:text-white transition">
        <ChevronRight size={20} />
      </button>
    </div>

  </div>

</div>


<div className="bg-gradient-to-r from-[#012E8C] to-[#063DAE] rounded-3xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-3">
                Be the first to know when properties go live in your city.
              </h3>

              <p className="text-blue-100">
                Join thousands of early users who trust Apna Aavaas.
              </p>
            </div>

            <div>
              <div className="bg-white rounded-2xl overflow-hidden flex flex-col sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-5 outline-none text-gray-700"
                />

                <button className="flex items-center justify-center gap-2 bg-white border-l border-gray-200 px-8 py-5 font-semibold text-[#012E8C] hover:bg-gray-50 transition">
                  <Bell size={18} />
                  Notify Me
                </button>
              </div>
            </div>
          </div>
        </div>
    </>

  );
}