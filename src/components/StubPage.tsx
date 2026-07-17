import { Link } from "@tanstack/react-router";
import { Phone, ArrowLeft, FileText } from "lucide-react";
import { CONTACT } from "../config/site";

const PHONE = CONTACT.phone;

interface StubPageProps {
  title: string;
  description?: string;
}

export default function StubPage({ title, description }: StubPageProps) {
  return (
    <div className="min-h-screen section-tint flex flex-col">
      {/* Header spacer */}
      <div className="h-16 md:h-20" />
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-lg">
          <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <FileText size={28} className="text-primary-600" />
          </div>
          <h1 className="font-heading font-bold text-3xl text-neutral-900 mb-3">{title}</h1>
          <p className="text-neutral-500 text-lg mb-8">
            {description ||
              "This page is being finalized. In the meantime, you can call us directly to learn more or book an appointment."}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${PHONE}`} className="btn-primary">
              <Phone size={18} />
              Call Us Now
            </a>
            <Link to="/" className="btn-outline">
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
