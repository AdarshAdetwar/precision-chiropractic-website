import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { ServiceCategory } from "../../data/services";
import ServiceCard from "./ServiceCard";

const INITIAL_COUNT = 4;

export default function ServiceCategorySection({
  title,
  description,
  icon: Icon,
  services,
}: ServiceCategory) {
  const [expanded, setExpanded] = useState(false);

  const visibleServices = services.slice(0, INITIAL_COUNT);
  const remainingServices = services.slice(INITIAL_COUNT);
  const remainingCount = remainingServices.length;

  return (
    <div>
      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
          <Icon size={22} className="text-white" />
        </div>
        <div>
          <h2 className="font-heading font-bold text-neutral-900 text-2xl mb-1.5">{title}</h2>
          <p className="text-neutral-500 leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleServices.map((service) => (
          <ServiceCard key={service.slug} {...service} />
        ))}
      </div>

      {remainingCount > 0 && (
        <>
          <div
            className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
              expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-5">
                {remainingServices.map((service) => (
                  <ServiceCard key={service.slug} {...service} />
                ))}
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="btn-outline"
            >
              {expanded ? "Show Less" : `Show More (+${remainingCount})`}
              {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
