import {
    ShieldCheck,
    UserRound,
    MapPin,
    Headphones,
    Search,
    ChevronDown,
    BadgeIndianRupee,
    FileText,
    Home,
    Users,
    Eye,
    Clock3,
    UserCheck,
    ArrowUpRight
  } from "lucide-react";
  import { TrendingUp, Wallet, ArrowRight } from "lucide-react";
  import { Mail, Send, Check } from "lucide-react";
  import partner from "./photos/partner.avif";
  import property from "./photos/property.avif";
  const partnerFeatures = [
    {
      icon: <Users size={22} />,
      title: "Wide Reach",
      desc: "Connect with genuine buyers across India.",
    },
    {
      icon: <ShieldCheck size={22} />,
      title: "Trusted Platform",
      desc: "100% verified leads and transparent deals.",
    },
    {
      icon: <TrendingUp size={22} />,
      title: "Business Growth",
      desc: "Grow your business with more opportunities.",
    },
    {
      icon: <Headphones size={22} />,
      title: "Dedicated Support",
      desc: "Personalized support at every step.",
    },
  ];

  const propertyFeatures = [
    {
      icon: <FileText size={22} />,
      title: "Easy Listing",
      desc: "List your property in just a few simple steps.",
    },
    {
      icon: <UserCheck size={22} />,
      title: "Verified Buyers",
      desc: "Get genuine inquiries from verified buyers.",
    },
    {
      icon: <Eye size={22} />,
      title: "Better Visibility",
      desc: "Maximum exposure for faster results.",
    },
    {
      icon: <Clock3 size={22} />,
      title: "Save Time",
      desc: "We connect you with the right buyers.",
    },
  ];

const benefits = [
    {
      icon: ShieldCheck,
      title: "Verified Properties",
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
      icon: Home,
      title: "Home Loan Support",
      desc: "Get connected with the best loan partners.",
    },
    {
      icon: UserRound,
      title: "Expert Guidance",
      desc: "Our real estate experts are here to help you.",
    },
    {
      icon: Headphones,
      title: "Post-Sale Support",
      desc: "We're with you even after the deal.",
    },
  ];
  export default function BuyHero() {
    return (
        <>
              <section className="relative min-h-[700px]">
  
  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
    }}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-black/20" />
  </div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14">

    {/* Breadcrumb */}
    <div className="text-sm text-slate-600 mb-6">
      Home <span className="mx-2">›</span> Buy
    </div>

    {/* Hero Content */}
    <div className="max-w-2xl">

      <h1 className="text-6xl font-bold text-[#0F2557] leading-tight">
        Buy Your Dream Home
      </h1>

      <p className="mt-6 text-xl text-slate-700 leading-relaxed">
        Discover verified properties from trusted
        builders and owners across India.
      </p>

      {/* Features */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">

        <div className="flex items-center gap-3">
          <ShieldCheck className="text-[#0A2E7D]" />
          <div>
            <h4 className="font-semibold">100% Verified</h4>
            <p className="text-sm text-gray-500">
              Verified
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <UserRound className="text-[#0A2E7D]" />
          <div>
            <h4 className="font-semibold">
              Direct Owners
            </h4>
            <p className="text-sm text-gray-500">
              No Brokerage
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <MapPin className="text-[#0A2E7D]" />
          <div>
            <h4 className="font-semibold">
              Best Locations
            </h4>
            <p className="text-sm text-gray-500">
              Across India
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Headphones className="text-[#0A2E7D]" />
          <div>
            <h4 className="font-semibold">
              Expert Support
            </h4>
            <p className="text-sm text-gray-500">
              Always There
            </p>
          </div>
        </div>

      </div>
    </div>

    {/* Search Card */}
    <div className="mt-20 bg-white rounded-3xl shadow-2xl p-7">

      {/* Tabs */}
      <div className="flex gap-3 mb-6">

        <button className="bg-[#0A2E7D] text-white px-8 py-3 rounded-xl font-medium">
          Buy
        </button>

        <button className="border border-slate-200 px-8 py-3 rounded-xl font-medium">
          New Launch
        </button>

      </div>

      {/* Filters */}
      <div className="grid lg:grid-cols-5 gap-4">

        <div className="border rounded-xl px-4 py-4 flex items-center">
          <input
            type="text"
            placeholder="Enter City, Locality or Project"
            className="w-full outline-none"
          />
        </div>

        <div className="border rounded-xl px-4 py-4 flex justify-between items-center">
          Property Type
          <ChevronDown size={18} />
        </div>

        <div className="border rounded-xl px-4 py-4 flex justify-between items-center">
          Budget Range
          <ChevronDown size={18} />
        </div>

        <div className="border rounded-xl px-4 py-4 flex justify-between items-center">
          Area (sq ft)
          <ChevronDown size={18} />
        </div>

        <button className="bg-[#0A2E7D] text-white rounded-xl flex items-center justify-center gap-3 font-semibold">
          <Search size={20} />
          Search Properties
        </button>

      </div>

    </div>

  </div>
</section>


<section className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-6">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-[#0B2B6A]">
        WHY BUY WITH APNA AAVAAS?
      </h2>
      <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
    </div>

    <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-5">
      {benefits.map((item, index) => (
        <div
          key={index}
          className="bg-white border rounded-2xl p-6 text-center hover:shadow-lg transition"
        >
          <item.icon
            size={34}
            className="mx-auto text-[#0B2B6A] mb-4"
          />

          <h3 className="font-semibold mb-3">
            {item.title}
          </h3>

          <p className="text-sm text-slate-500">
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>


<section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-6">

          {/* Left Side */}
          <div className="bg-white rounded-3xl border border-slate-100 p-10 shadow-sm">
            <h2 className="text-5xl font-bold text-[#0A2E7D] leading-tight">
              Smart Investment
              <br />
              Better Future
            </h2>

            <div className="w-14 h-1 bg-amber-400 rounded-full mt-5 mb-6"></div>

            <p className="text-slate-600 text-lg leading-relaxed max-w-lg">
              Real estate is not just buying a property,
              it's building a secure future.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-12">

              <div>
                <TrendingUp
                  className="text-[#0A2E7D] mb-4"
                  size={30}
                />
                <h3 className="font-semibold text-slate-900">
                  High ROI
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  Real estate gives the best returns.
                </p>
              </div>

              <div>
                <Wallet
                  className="text-[#0A2E7D] mb-4"
                  size={30}
                />
                <h3 className="font-semibold text-slate-900">
                  Wealth Creation
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  Build long-term wealth for life.
                </p>
              </div>

              <div>
                <ShieldCheck
                  className="text-[#0A2E7D] mb-4"
                  size={30}
                />
                <h3 className="font-semibold text-slate-900">
                  Secure Future
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  A stable tomorrow for your family.
                </p>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div className="bg-white rounded-3xl border border-slate-100 p-10 shadow-sm">
            <h2 className="text-3xl font-bold text-[#0A2E7D] mb-8">
              Estimate Your Home Loan
            </h2>

            <div className="grid lg:grid-cols-[1fr_260px] gap-8">

              {/* Inputs */}
              <div>

                <div className="mb-8">
                  <div className="flex justify-between mb-3">
                    <span>Property Value</span>
                    <span className="font-semibold">
                      ₹ 50,00,000
                    </span>
                  </div>

                  <input
                    type="range"
                    min="1000000"
                    max="20000000"
                    className="w-full"
                  />
                </div>

                <div className="mb-8">
                  <div className="flex justify-between mb-3">
                    <span>Down Payment</span>
                    <span className="font-semibold">
                      ₹ 10,00,000
                    </span>
                  </div>

                  <input
                    type="range"
                    min="100000"
                    max="5000000"
                    className="w-full"
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-3">
                    <span>Loan Tenure</span>
                    <span className="font-semibold">
                      20 Years
                    </span>
                  </div>

                  <input
                    type="range"
                    min="5"
                    max="30"
                    className="w-full"
                  />
                </div>

              </div>

              {/* Result Card */}
              <div className="bg-slate-50 rounded-2xl p-6 border">
                <p className="text-slate-500 text-sm mb-3">
                  Your Estimated EMI
                </p>

                <h3 className="text-4xl font-bold text-[#0A2E7D]">
                  ₹ 41,822
                </h3>

                <span className="text-slate-500">
                  / month
                </span>

                <div className="mt-8">
                  <p className="text-sm text-slate-500">
                    You'll Pay Back
                  </p>

                  <p className="text-xl font-semibold mt-2">
                    ₹ 1,00,37,280
                  </p>
                </div>

                <button className="w-full mt-8 bg-[#0A2E7D] text-white rounded-xl py-4 font-medium flex items-center justify-center gap-2 hover:bg-[#08225E] transition">
                  Check Eligibility
                  <ArrowRight size={18} />
                </button>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>

    <section className="py-12 bg-white">
  <div className="max-w-7xl mx-auto px-6">

    <div className="bg-white border border-slate-100 rounded-[40px] p-12 lg:p-16 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">

      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div>

          <span className="inline-flex items-center px-4 py-2 rounded-full bg-[#F8FAFC] text-[#0A2E7D] font-medium text-sm">
            ✨ Exclusive Access
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900 leading-tight">
            Be The First To Access
            <span className="block text-[#0A2E7D]">
              Premium Properties
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-500 max-w-xl">
            Join thousands of home buyers and investors
            receiving verified listings, exclusive launches,
            and special investment opportunities.
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 mt-10">

            <div>
              <h3 className="text-4xl font-bold text-slate-900">
                10K+
              </h3>
              <p className="text-slate-500">
                Active Buyers
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-slate-900">
                500+
              </h3>
              <p className="text-slate-500">
                Verified Listings
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-slate-900">
                15+
              </h3>
              <p className="text-slate-500">
                Cities
              </p>
            </div>

          </div>

        </div>

        {/* Right */}
        <div>

          <div className="bg-[#FAFAFA] border border-slate-100 rounded-[30px] p-8">

            <h3 className="text-2xl font-bold text-slate-900">
              Get Early Access
            </h3>

            <p className="mt-2 text-slate-500">
              Receive property alerts before they go public.
            </p>

            <div className="mt-8 flex gap-4">

              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-16 px-6 rounded-2xl border border-slate-200 outline-none focus:border-[#0A2E7D]"
              />

              <button className="px-8 bg-[#0A2E7D] text-white rounded-2xl font-semibold hover:bg-[#08245E] transition">
                Notify Me
              </button>

            </div>

            <div className="flex gap-8 mt-6 text-sm text-slate-500">

              <span>✓ No Spam</span>
              <span>✓ Early Access</span>
              <span>✓ Best Deals</span>

            </div>

          </div>

        </div>

      </div>

    </div>

  </div>
</section>


<section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
            Opportunities
          </p>

          <h2 className="mt-3 text-4xl md:text-5xl font-semibold text-slate-900">
            Grow With Apna Aavaas
          </h2>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-6">

          {/* Partner Card */}
          <div className="group border border-slate-200 rounded-[32px] overflow-hidden bg-white hover:border-slate-300 transition-all duration-300">

            <div className="h-[320px] overflow-hidden">
              <img
                src={partner}
                alt="Partner With Us"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
            </div>

            <div className="p-8">

              <span className="text-sm text-slate-400">
                For Builders & Agents
              </span>

              <h3 className="mt-2 text-3xl font-semibold text-slate-900">
                Partner With Us
              </h3>

              <p className="mt-4 text-slate-500 leading-relaxed">
                Expand your reach, connect with verified buyers,
                and grow your business through a trusted platform.
              </p>

              <button className="mt-8 flex items-center gap-2 text-[#0B2B6A] font-medium">
                Learn More
                <ArrowUpRight size={18} />
              </button>

            </div>
          </div>

          {/* List Property Card */}
          <div className="group border border-slate-200 rounded-[32px] overflow-hidden bg-white hover:border-slate-300 transition-all duration-300">

            <div className="h-[320px] overflow-hidden">
              <img
                src={property}
                alt="List Property"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
            </div>

            <div className="p-8">

              <span className="text-sm text-slate-400">
                For Property Owners
              </span>

              <h3 className="mt-2 text-3xl font-semibold text-slate-900">
                List Your Property
              </h3>

              <p className="mt-4 text-slate-500 leading-relaxed">
                Showcase your property to thousands of buyers
                looking for their next investment or dream home.
              </p>

              <button className="mt-8 flex items-center gap-2 text-[#0B2B6A] font-medium">
                Start Listing
                <ArrowUpRight size={18} />
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
        </>

    );
  }