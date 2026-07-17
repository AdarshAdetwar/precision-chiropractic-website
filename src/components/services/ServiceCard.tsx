import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ServiceItem } from "../../data/services";

export default function ServiceCard({ name, description, slug, icon: Icon }: ServiceItem) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug }}
      className="card p-6 flex flex-col hover:-translate-y-1 transition-all duration-300"
    >
      <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-5">
        <Icon size={22} className="text-primary-600" />
      </div>
      <h3 className="font-heading font-bold text-neutral-900 text-base mb-2">{name}</h3>
      <p className="text-neutral-500 text-sm leading-relaxed flex-1">{description}</p>
      <div className="flex items-center gap-1 text-primary-600 text-sm font-semibold mt-4">
        Learn More <ArrowRight size={15} />
      </div>
    </Link>
  );
}
