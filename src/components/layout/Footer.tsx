import { Link } from "@tanstack/react-router";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import Logo from "../brand/Logo";
import { CONTACT } from "../../config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;
const WHATSAPP = CONTACT.whatsapp;
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;
const EMAIL = CONTACT.email;

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Doctors", path: "/doctors" },
  { label: "Our Team", path: "/team" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact Us", path: "/contact" },
];

const serviceLinks = [
  { label: "Chiropractic Care", path: "/services/chiropractic-care" },
  { label: "Pain Management", path: "/services/pain-management" },
  { label: "Rehabilitation", path: "/services/rehabilitation" },
  { label: "Manual Therapy", path: "/services/manual-therapy" },
  { label: "Assessment", path: "/services/assessment" },
  { label: "View All Services", path: "/services" },
];

const conditionLinks = [
  { label: "Conditions Overview", path: "/conditions" },
  { label: "Chiropractic Conditions", path: "/conditions/chiropractic" },
  { label: "Osteopathy Conditions", path: "/conditions/osteopathy" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-neutral-900 text-neutral-400 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-500/60 to-transparent" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-80 bg-primary-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-24 md:pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link
              to="/"
              className="flex items-center gap-3 mb-5"
              aria-label="Precision Chiropractic & Spine Clinic – Home"
            >
              <Logo size={40} className="w-10 h-10 flex-shrink-0" />

              <div>
                <div className="text-white font-heading font-bold text-base">
                  Precision Chiropractic
                </div>
                <div className="text-neutral-400 text-xs">& Spine Clinic</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Ahmedabad's most trusted chiropractic and spine clinic. Evidence-based,
              patient-centred care for lasting relief — without surgery.
            </p>
            {/* Contact quick info */}
            <div className="space-y-3 mb-6">
              <a
                href={`tel:${PHONE}`}
                className="flex items-center gap-3 text-sm hover:text-white transition-colors group"
              >
                <Phone size={15} className="text-primary-400 flex-shrink-0" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm hover:text-white transition-colors group"
              >
                <MessageCircle size={15} className="text-teal-400 flex-shrink-0" />
                WhatsApp: {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 text-sm hover:text-white transition-colors group break-all"
              >
                <Mail size={15} className="text-primary-400 flex-shrink-0" />
                {EMAIL}
              </a>
              <a
                href={CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm hover:text-white transition-colors"
                aria-label="Open location in Google Maps for directions"
              >
                <MapPin size={15} className="text-primary-400 flex-shrink-0 mt-0.5" />
                <span>{CONTACT.address.full}</span>
              </a>
              <div className="flex items-center gap-3 text-sm">
                <Clock size={15} className="text-teal-400 flex-shrink-0" />
                {CONTACT.hours.weekdays} · {CONTACT.hours.saturday}
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href={CONTACT.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-neutral-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href={CONTACT.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-neutral-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href={CONTACT.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-neutral-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-sm hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-sm hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Conditions */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Conditions</h4>
            <ul className="space-y-2.5">
              {conditionLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-sm hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">
                Patient Resources
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: "Blog", path: "/patient-resources/blog" },
                  { label: "FAQ", path: "/patient-resources/faq" },
                  { label: "First Visit Guide", path: "/patient-resources/first-visit" },
                ].map(({ label, path }) => (
                  <li key={path}>
                    <Link
                      to={path}
                      className="text-sm hover:text-white hover:pl-1 transition-all duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-500">
            © {year} Precision Chiropractic & Spine Clinic. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
