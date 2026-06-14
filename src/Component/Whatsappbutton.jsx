import React, { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const whatsappNumber = "919424094362";

  const sendMessage = () => {
    if (!message.trim()) return;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setMessage("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Box */}
      <div
        className={`absolute bottom-20 right-0 w-[360px] transition-all duration-300 ${
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-5 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-slate-100">
          
          {/* Header */}
          <div className="bg-[#25D366] p-4 text-white">
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/100"
                alt=""
                className="w-12 h-12 rounded-full border-2 border-white"
              />

              <div>
                <h3 className="font-semibold">
                  Property Expert
                </h3>

                <p className="text-xs flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-300"></span>
                  Online
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="bg-[#ECE5DD] h-[300px] overflow-y-auto p-4 space-y-3">
            <div className="bg-white p-3 rounded-2xl rounded-tl-sm max-w-[85%] text-sm shadow">
              👋 Welcome to PropertyHub.
              <br />
              How can we help you today?
            </div>

            <div className="bg-white p-3 rounded-2xl rounded-tl-sm max-w-[85%] text-sm shadow">
              Looking to Buy, Sell or Rent a Property?
            </div>
          </div>

          {/* Input */}
          <div className="bg-white p-3 border-t flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && sendMessage()
              }
              className="flex-1 h-11 px-4 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-green-200"
            />

            <button
              onClick={sendMessage}
              className="w-11 h-11 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="relative w-16 h-16 rounded-full bg-[#25D366] shadow-2xl flex items-center justify-center text-white"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30"></span>

        {open ? (
          <X size={28} className="relative z-10" />
        ) : (
          <MessageCircle size={30} className="relative z-10" />
        )}
      </button>
    </div>
  );
}