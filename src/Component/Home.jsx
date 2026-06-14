import {
    Search,
    MapPin,
    ChevronDown,
    CheckCircle,
    ShieldCheck,

    Handshake,
    Building2,
    Bell,

    Landmark,
    Building,
    FileText,

    ClipboardCheck,
    BadgeCheck,


  } from "lucide-react";
  import Whatsappbutton from "./Whatsappbutton"
  const features = [
    {
      icon: <ShieldCheck size={42} />,
      title: "Verification First",
      desc: "Every property goes through a strict verification process.",
    },
    {
      icon: <Search size={42} />,
      title: "Transparency Always",
      desc: "Real information, real pricing, real ownership.",
    },
    {
      icon: <Handshake size={42} />,
      title: "Better Experience",
      desc: "Technology + Experts working together for you.",
    },
    {
      icon: <Building2 size={42} />,
      title: "Pan India Vision",
      desc: "Building the most trusted real estate network.",
    },
  ];
  const cities = [
    {
      name: "Gurugram",
      icon: <Building2 size={70} />,
    },
    {
      name: "Noida",
      icon: <Landmark size={70} />,
    },
    {
      name: "Greater Noida",
      icon: <Building size={70} />,
    },
    {
      name: "Faridabad",
      icon: <Building2 size={70} />,
    },
    {
      name: "Ghaziabad",
      icon: <Landmark size={70} />,
    },
    {
      name: "And More",
      icon: <MapPin size={70} />,
    },
  ];
  const steps = [
    {
      number: "01",
      icon: <FileText size={38} />,
      title: "Property Submission",
      description:
        "Properties submitted by owners or partners.",
    },
    {
      number: "02",
      icon: <ShieldCheck size={38} />,
      title: "Verification Process",
      description:
        "Our experts verify every detail thoroughly.",
    },
    {
      number: "03",
      icon: <ClipboardCheck size={38} />,
      title: "Quality Check",
      description:
        "We ensure authenticity and legal compliance.",
    },
    {
      number: "04",
      icon: <BadgeCheck size={38} />,
      title: "Go Live",
      description:
        "Only verified properties go live on our platform.",
    },
  ];
  export default function HeroSection() {
    return (
        <>
              <section className="relative min-h-[700px] overflow-hidden bg-white">
        {/* Background Building Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2070')",
          }}
        >
          <div className="absolute inset-0 bg-white/75"></div>
        </div>
  
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-16">
          {/* Heading */}
          <div className="max-w-2xl">
            <h1 className="text-5xl lg:text-6xl font-bold text-[#0D2C5A] leading-tight">
              Find Verified Properties
              <br />
              Across India
            </h1>
  
            <p className="mt-5 text-xl text-gray-700 leading-relaxed">
              Buy, Sell, Rent & Invest in Residential and Commercial
              Properties.
            </p>
          </div>
  
          {/* Search Card */}
          <div className="mt-10 bg-white rounded-3xl shadow-xl border border-gray-100 p-6 max-w-6xl">
            {/* Tabs */}
            <div className="flex gap-3 mb-6">
              <button className="bg-[#0D2C5A] text-white px-10 py-3 rounded-xl font-medium">
                Buy
              </button>
  
              <button className="border border-gray-200 px-10 py-3 rounded-xl text-gray-600 font-medium hover:bg-gray-50">
                Rent
              </button>
  
              <button className="border border-gray-200 px-10 py-3 rounded-xl text-gray-600 font-medium hover:bg-gray-50">
                Commercial
              </button>
            </div>
  
            {/* Search Row */}
            <div className="grid lg:grid-cols-[2fr_1.2fr_1fr_1fr_auto] gap-4">
              {/* Location */}
              <div className="flex items-center border rounded-xl px-4 py-4">
                <MapPin className="w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter City, Locality or Project"
                  className="ml-3 w-full outline-none"
                />
              </div>
  
              {/* Property Type */}
              <button className="flex justify-between items-center border rounded-xl px-4 py-4 text-gray-600">
                Property Type
                <ChevronDown size={18} />
              </button>
  
              {/* Budget */}
              <button className="flex justify-between items-center border rounded-xl px-4 py-4 text-gray-600">
                Budget
                <ChevronDown size={18} />
              </button>
  
              {/* Area */}
              <button className="flex justify-between items-center border rounded-xl px-4 py-4 text-gray-600">
                Area (sq ft)
                <ChevronDown size={18} />
              </button>
  
              {/* Search Button */}
              <button className="bg-[#0D2C5A] hover:bg-[#0A2348] text-white rounded-xl px-8 py-4 flex items-center justify-center gap-3 font-semibold transition">
                <Search size={20} />
                Search
              </button>
            </div>
          </div>
  
          {/* Features */}
          <div className="flex flex-wrap gap-10 mt-8 text-gray-700">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-600 w-5 h-5" />
              <span>100% Verified Listings</span>
            </div>
  
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-600 w-5 h-5" />
              <span>No Brokerage Options</span>
            </div>
  
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-600 w-5 h-5" />
              <span>Direct Owner Listings</span>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-blue-600 font-semibold mb-3">
            We're Building the Future of Real Estate
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            A Better Way to Buy, Rent & Invest
          </h2>

          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mt-5"></div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-slate-100 rounded-3xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-center text-[#173C8E] mb-5">
                {item.icon}
              </div>

              <h3 className="font-bold text-xl text-slate-900 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Newsletter Box */}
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
      </div>
    </section>

    <section className="py-16">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-center text-blue-700 font-semibold mb-10">
      Launching Soon In
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
      {cities.map((city) => (
        <div
          key={city.name}
          className="flex flex-col items-center group"
        >
          <div className="text-blue-300 group-hover:text-blue-600 transition duration-300">
            {city.icon}
          </div>

          <p className="mt-4 font-semibold text-gray-700">
            {city.name}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>
<section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900">
            How It Works
          </h2>

          <p className="mt-4 text-slate-500">
            Our simple 4-step process to ensure a trusted experience
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-lg transition duration-300"
            >
              {/* Top */}
              <div className="flex items-center justify-between mb-8">
                <div className="text-[#1E40AF]">
                  {step.icon}
                </div>

                <div className="text-right">
                  <p className="text-sm text-slate-400">
                    Step
                  </p>

                  <span className="text-2xl font-bold text-[#1E40AF]">
                    {step.number}
                  </span>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {step.title}
              </h3>

              <p className="text-slate-500 leading-relaxed">
                {step.description}
              </p>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden xl:block absolute top-16 -right-3 w-6 h-[2px] bg-blue-200"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
    <Whatsappbutton />
        </>

    );
  }