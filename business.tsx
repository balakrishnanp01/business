import { motion } from "motion/react";
import { useState } from "react";
import { Phone, MessageCircle, Instagram, Clock, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const contactDetails = [
    {
      id: "c1",
      name: "Direct Call support",
      value: "+91 9345331683",
      href: "tel:+919345331683",
      icon: Phone,
      label: "Call Us"
    },
    {
      id: "c2",
      name: "WhatsApp Hotline",
      value: "+91 9345331683",
      href: "https://wa.me/919345331683",
      icon: MessageCircle,
      label: "Chat Now"
    },
    {
      id: "c3",
      name: "Instagram Portfolio",
      value: "@balasky63",
      href: "https://instagram.com/balasky63",
      icon: Instagram,
      label: "Follow Us"
    }
  ];

  const websiteUrl = typeof window !== "undefined" ? window.location.href : "https://everframepolaroids.com";
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(websiteUrl)}`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#060606] border-t border-stone-900">
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-gold-500/2 rounded-full blur-[140px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-[11px] uppercase tracking-widest text-[#D4AF37] block mb-2 font-semibold">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Connect With <span className="text-[#D4AF37] italic font-normal">Our Studio</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm max-w-lg mx-auto font-light leading-relaxed">
            Have questions regarding bulk rates, packaging templates, or customized designs? Reach out to us through any channel below.
          </p>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {contactDetails.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-[#111] to-black border border-white/10 hover:border-[#D4AF37]/30 p-8 rounded-2xl text-center flex flex-col justify-between items-center group transition-all duration-300"
              >
                <div>
                  {/* Glowing logo badge frame */}
                  <div className="w-14 h-14 bg-black border border-gold-400/20 rounded-xl flex items-center justify-center mb-6 group-hover:border-[#D4AF37]/45 transition-colors duration-300 mx-auto">
                    <Icon className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" />
                  </div>

                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#D4AF37]">
                    {item.name}
                  </span>
                  
                  <h3 className="font-serif font-medium text-lg text-white mt-1 mb-5">
                    {item.value}
                  </h3>
                </div>

                <a
                  id={`contact-action-btn-${item.id}`}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-2.5 w-full bg-white/5 border border-white/10 hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-black text-white font-sans text-[10px] font-bold uppercase tracking-widest text-center rounded-full transition-all duration-300"
                >
                  {item.label}
                </a>

              </motion.div>
            );
          })}
        </div>

        {/* Studio operations/quick assistance notes block */}
        <div className="mt-16 bg-gradient-to-br from-[#111] to-black border border-white/10 p-8 rounded-2xl grid gap-6 lg:grid-cols-[1fr_auto] items-center max-w-5xl mx-auto">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <div className="text-left font-sans text-xs">
              <span className="text-stone-300 block font-bold uppercase tracking-wider">Business operations</span>
              <p className="text-stone-500 mt-0.5">Everyday: 9:00 AM to 10:00 PM</p>
            </div>
          </div>

          <div className="w-[1px] h-8 bg-white/10 hidden sm:block" />

          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <div className="text-left font-sans text-xs">
              <span className="text-stone-300 block font-bold uppercase tracking-wider">Delivery Coverage</span>
              <p className="text-stone-500 mt-0.5">Direct Pan-India shipping service</p>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-center rounded-2xl bg-[#090909] border border-white/10 p-4">
            <div>
              <span className="font-sans text-[11px] uppercase tracking-widest text-[#D4AF37] block mb-2 font-semibold">
                Scan & Visit Our Website
              </span>
              <p className="text-stone-400 text-sm max-w-xl font-light leading-relaxed">
                Scan this QR code to open the website directly, or use the button to go there now.
              </p>
              <a
                href={websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-5 py-3 bg-[#111] border border-white/10 text-white text-[10px] uppercase tracking-widest rounded-full hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-gold-300" />
                Visit Website
              </a>
            </div>

            <div className="flex justify-center items-center rounded-3xl border border-white/10 bg-white/5 p-4">
              <img src={qrImageUrl} alt="Website QR code" className="w-40 h-40 object-contain rounded-2xl" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
