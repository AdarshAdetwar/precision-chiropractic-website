import { Phone, MessageCircle, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { CONTACT } from "../../config/site";

const PHONE = CONTACT.phone;
const PHONE_DISPLAY = CONTACT.phoneDisplay;
const WHATSAPP = CONTACT.whatsapp;
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;
const EMAIL = CONTACT.email;

const hours = [
  { days: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
  { days: "Saturday", time: "9:00 AM – 5:00 PM" },
  { days: "Sunday", time: "Closed" },
];

export default function Contact() {
  return (
    <section className="py-20 md:py-28 bg-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-heading mb-4">Contact Us & Find Us</h2>
          <p className="section-subheading">
            Ready to start your recovery? Give us a call or visit us at our South Bopal clinic.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info cards — left */}
          <div className="lg:col-span-2 space-y-4">
            {/* Call */}
            <a
              href={`tel:${PHONE}`}
              className="card p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={22} className="text-primary-600" />
              </div>
              <div>
                <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1">
                  Phone
                </div>
                <div className="font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                  {PHONE_DISPLAY}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">Tap to call now</div>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageCircle size={22} className="text-teal-600" />
              </div>
              <div>
                <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1">
                  WhatsApp
                </div>
                <div className="font-bold text-neutral-900 group-hover:text-teal-600 transition-colors">
                  {PHONE_DISPLAY}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">Message us directly</div>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${EMAIL}`}
              className="card p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail size={22} className="text-primary-600" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1">
                  Email
                </div>
                <div className="font-bold text-neutral-900 group-hover:text-primary-600 transition-colors break-all">
                  {EMAIL}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  We reply within one business day
                </div>
              </div>
            </a>

            {/* Address */}
            <a
              href={CONTACT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card p-5 flex items-start gap-4 hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={22} className="text-primary-600" />
              </div>
              <div>
                <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-1">
                  Address
                </div>
                <div className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors leading-snug">
                  A Block, Shop 128, Aarohi Galleria
                </div>
                <div className="text-neutral-500 text-sm mt-0.5">Arohi Crest Rd, South Bopal</div>
                <div className="text-neutral-500 text-sm">Ahmedabad, Gujarat 380057</div>
                <div className="flex items-center gap-1 text-primary-500 text-xs font-medium mt-1.5">
                  <ExternalLink size={11} /> Get Directions
                </div>
              </div>
            </a>

            {/* Hours */}
            <div className="card p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock size={22} className="text-teal-600" />
                </div>
                <div className="text-xs font-semibold text-neutral-500 uppercase tracking-wide">
                  Working Hours
                </div>
              </div>
              <div className="space-y-2">
                {hours.map(({ days, time }) => (
                  <div key={days} className="flex justify-between items-center">
                    <span className="text-neutral-600 text-sm">{days}</span>
                    <span
                      className={`text-sm font-semibold ${time === "Closed" ? "text-neutral-500" : "text-neutral-900"}`}
                    >
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a href={`tel:${PHONE}`} className="btn-primary w-full text-base py-4">
              <Phone size={20} />
              Call Now — Book Your Appointment
            </a>
          </div>

          {/* Map — right */}
          <div className="lg:col-span-3 rounded-3xl overflow-hidden shadow-card min-h-[420px] lg:min-h-0">
            <iframe
              title="Precision Chiropractic Clinic Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.0073467789!2d72.46848977508!3d23.024413979169!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b6ed0db1c3d%3A0x1f5b3cffa45c9a40!2sPrecision%20Chiropractic%20Clinic!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
