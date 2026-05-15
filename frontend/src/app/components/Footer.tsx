import { Link } from "react-router";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#8B0000] rounded-full flex items-center justify-center">
                <img 
                    src="/images/mnkda-logo.jpeg" 
                    alt="MNKDA Logo" 
                    className="w-full h-full object-contain"
                  />
              </div>
              <div>
                <h3 className="font-bold text-lg">MNKDA</h3>
                <p className="text-xs text-gray-400">Karate Academy</p>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Building discipline, character, and excellence through the art of
              Karate.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-[#D4AF37]">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#D4AF37] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/sensei" className="text-gray-400 hover:text-[#D4AF37] transition">
                  Our Sensei
                </Link>
              </li>
              <li>
                <Link to="/milestones" className="text-gray-400 hover:text-[#D4AF37] transition">
                  Milestones
                </Link>
              </li>
              <li>
                <Link to="/stats" className="text-gray-400 hover:text-[#D4AF37] transition">
                  Stats & Records
                </Link>
              </li>
            </ul>
          </div>

          {/* Store */}
          <div>
            <h4 className="font-semibold mb-4 text-[#D4AF37]">Store</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/store" className="text-gray-400 hover:text-[#D4AF37] transition">
                  Shop Home
                </Link>
              </li>
              <li>
                <Link to="/store/products" className="text-gray-400 hover:text-[#D4AF37] transition">
                  Equipment
                </Link>
              </li>
              <li>
                <Link to="/portal" className="text-gray-400 hover:text-[#D4AF37] transition">
                  Student Portal
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-gray-400 hover:text-[#D4AF37] transition">
                  Join MNKDA
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-[#D4AF37]">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">
                  Verali garden sion chunabhatti - 400022
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span className="text-gray-400">+91 98198 71431</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span className="text-gray-400">maheshnavale@gmail.com</span>
              </li>
            </ul>

            {/* Social Media */}
            <div className="flex gap-3 mt-4">
              <a
                href="https://www.facebook.com/mahesh.navle.1"
                className="w-8 h-8 bg-[#8B0000] rounded-full flex items-center justify-center hover:bg-[#660000] transition"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/navale.mahesh?igsh=MXRrbWN1emtsNWRnag=="
                className="w-8 h-8 bg-[#8B0000] rounded-full flex items-center justify-center hover:bg-[#660000] transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com/@maheshnavale26?si=UjF-Nr6VjA6enT5h"
                className="w-8 h-8 bg-[#8B0000] rounded-full flex items-center justify-center hover:bg-[#660000] transition"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2026 MNKDA Karate Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
