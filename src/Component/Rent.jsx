import React from "react";
import {
  ShieldCheck,
  MapPin,
  Headphones,
  UserRound,
  Search,
  Home,
  BadgeIndianRupee,
  FileText,
  Lock,
  Users,
  BadgeCheck,
  HeartHandshake,
  ArrowRight,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
const rentBenefits = [
    {
      title: "Verified Properties",
      desc: "Every property is verified for your safety.",
      icon: ShieldCheck,
    },
    {
      title: "No Brokerage",
      desc: "Zero brokerage on all rental deals.",
      icon: BadgeIndianRupee,
    },
    {
      title: "Easy Documentation",
      desc: "Simple & digital rental agreement process.",
      icon: FileText,
    },
    {
      title: "Secure & Safe",
      desc: "Your safety and privacy are our priority.",
      icon: Lock,
    },
    {
      title: "Trusted by Thousands",
      desc: "Join thousands of happy renters across India.",
      icon: Users,
    },
    {
      title: "24/7 Assistance",
      desc: "Our support team is always here for you.",
      icon: Headphones,
    },
  ];
  const features = [
    {
      icon: Home,
      title: "Verified Listings",
      desc: "Only genuine and verified properties.",
    },
    {
      icon: BadgeCheck,
      title: "Transparent Deals",
      desc: "Clear pricing with no hidden charges.",
    },
    {
      icon: HeartHandshake,
      title: "Smooth Move-in",
      desc: "Hassle-free process from start to move-in.",
    },
    {
      icon: ShieldCheck,
      title: "Long-term Support",
      desc: "We're with you even after you move in.",
    },
  ];

  
  const rentalCategories = [
    {
      title: "Apartments",
      desc: "Modern living spaces",
      image: "/rent/apartment.jpg",
    },
    {
      title: "Independent Houses",
      desc: "Privacy with comfort",
      image: "/rent/house.jpg",
    },
    {
      title: "PG / Co-living",
      desc: "Affordable community living",
      image: "/rent/pg.jpg",
    },
    {
      title: "Builder Floors",
      desc: "Premium & independent floors",
      image: "/rent/floor.jpg",
    },
    {
      title: "Villas",
      desc: "Luxury living for you",
      image: "/rent/villa.jpg",
    },
  ];
const Feature = ({ icon, title, text }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-xl bg-[#F7F3ED] flex items-center justify-center text-[#0B2B6A]">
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
};

const RentHero = () => {
  return (
    <>
        <section className="relative min-h-[700px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16">
        {/* Breadcrumb */}
        <div className="text-sm text-slate-500 mb-8">
          Home <span className="mx-2">›</span> Rent
        </div>

        {/* Hero Content */}
        <div className="max-w-2xl">
          <span className="inline-flex px-4 py-2 rounded-full bg-[#F7F3ED] text-[#0B2B6A] text-sm font-medium mb-6">
            RENT WITH EASE
          </span>

          <h1 className="text-5xl md:text-6xl font-bold text-[#0B2B6A] leading-tight">
            Find Rental Homes
            <br />
            That Feel Like Yours
          </h1>

          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-xl">
            Verified rental properties across India.
            Safe. Transparent. Hassle-free.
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
              text="On Rentals"
            />

            <Feature
              icon={<MapPin size={20} />}
              title="Best Locations"
              text="Across India"
            />

            <Feature
              icon={<Headphones size={20} />}
              title="24/7 Support"
              text="We're Here"
            />
          </div>
        </div>

        {/* Search Card */}
        <div className="mt-16 bg-white rounded-[32px] border border-slate-100 shadow-xl p-6 max-w-6xl">
          {/* Tabs */}
          <div className="flex gap-3 mb-6">
            <button className="bg-[#0B2B6A] text-white px-8 py-3 rounded-xl font-medium">
              Rent
            </button>

            <button className="border border-slate-200 px-8 py-3 rounded-xl font-medium text-slate-600">
              PG / Co-Living
            </button>
          </div>

          {/* Search Filters */}
          <div className="grid lg:grid-cols-5 gap-4">
            <div className="border border-slate-200 rounded-xl h-14 px-4 flex items-center">
              <input
                type="text"
                placeholder="Enter City, Locality or Project"
                className="w-full outline-none bg-transparent"
              />
            </div>

            <button className="border border-slate-200 rounded-xl h-14 px-4 flex items-center justify-between text-slate-600">
              Property Type
              <ChevronDown size={18} />
            </button>

            <button className="border border-slate-200 rounded-xl h-14 px-4 flex items-center justify-between text-slate-600">
              Rent Range
              <ChevronDown size={18} />
            </button>

            <button className="border border-slate-200 rounded-xl h-14 px-4 flex items-center justify-between text-slate-600">
              BHK Type
              <ChevronDown size={18} />
            </button>

            <button className="bg-[#0B2B6A] text-white rounded-xl h-14 flex items-center justify-center gap-2 font-medium hover:bg-[#08245E] transition">
              <Search size={18} />
              Search Rentals
            </button>
          </div>
        </div>
      </div>
    </section>



    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
            WHY RENT WITH APNA AAVAAS?
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-[#0B2B6A]">
            Rent Better. Live Better.
          </h2>

          <div className="w-16 h-1 bg-[#0B2B6A] rounded-full mx-auto mt-5" />
        </div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-5">

          {rentBenefits.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-slate-100 rounded-3xl p-6 text-center hover:shadow-lg transition"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#F7F3ED] mx-auto flex items-center justify-center mb-5">
                <item.icon
                  size={24}
                  className="text-[#0B2B6A]"
                />
              </div>

              <h3 className="font-semibold text-slate-900">
                {item.title}
              </h3>

              <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

        {/* Categories */}
        <div className="mt-20">

          <h3 className="text-center text-2xl font-bold text-[#0B2B6A] mb-10">
            POPULAR RENTAL CATEGORIES
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">

            {rentalCategories.map((item, index) => (
              <div
                key={index}
                className="group bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xl transition"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-5">
                  <h4 className="font-semibold text-lg text-slate-900">
                    {item.title}
                  </h4>

                  <p className="text-slate-500 text-sm mt-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>

          {/* Arrow */}
          <div className="flex justify-end mt-8">
            <button className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center hover:bg-[#0B2B6A] hover:text-white transition">
              <ChevronRight size={20} />
            </button>
          </div>

        </div>

      </div>
    </section>


    <section className="pt-4 pb-8 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="border border-slate-100 rounded-[28px] p-8 lg:p-10">

          <div className="grid lg:grid-cols-[350px_1fr] gap-10 items-center">

            {/* Left Content */}
            <div>
              <span className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-400">
                Why Choose Apna Aavaas For Rent?
              </span>

              <h2 className="mt-4 text-4xl font-bold text-[#0B2B6A] leading-tight">
                More Than Just
                <br />
                Finding a Home.
              </h2>

              <p className="mt-4 text-slate-500 leading-relaxed">
                We make renting simple, transparent and
                stress-free.
              </p>

              <button className="mt-8 bg-[#0B2B6A] text-white px-6 h-12 rounded-xl flex items-center gap-2 font-medium hover:bg-[#08245E] transition">
                Know More About Us
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {features.map((item, index) => (
                <div key={index}>

                  <div className="w-14 h-14 rounded-2xl bg-[#F8F3EC] flex items-center justify-center mb-4">
                    <item.icon
                      size={26}
                      className="text-[#0B2B6A]"
                    />
                  </div>

                  <h3 className="font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>

                </div>
              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
    </>

  );
};

export default RentHero;