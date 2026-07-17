import { Clock } from "lucide-react";
import type { ConditionCategory, ConditionItem } from "../../data/conditions";

function ConditionCard({ name, patientPhrase, description, outlook, icon: Icon }: ConditionItem) {
  return (
    <div className="group relative flex flex-col h-full border border-neutral-100 bg-white/90 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 p-6 overflow-hidden">
      <Icon
        aria-hidden
        size={72}
        strokeWidth={1}
        className="absolute -right-3 -bottom-3 text-primary-50 group-hover:text-primary-100 transition-colors pointer-events-none"
      />
      <div className="relative w-11 h-11 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
        <Icon size={20} className="text-primary-600" />
      </div>
      <p className="relative font-heading font-bold text-neutral-900 text-base leading-snug mb-1">
        &ldquo;{patientPhrase}&rdquo;
      </p>
      <p className="relative text-primary-600 text-xs font-semibold uppercase tracking-wide mb-3">
        {name}
      </p>
      <p className="relative text-neutral-500 text-sm leading-relaxed mb-4 flex-1">{description}</p>
      <div className="relative flex items-center gap-1.5 text-teal-700 text-xs font-medium bg-teal-50 border border-teal-100 rounded-full px-3 py-1.5 w-fit">
        <Clock size={12} className="flex-shrink-0" />
        {outlook}
      </div>
    </div>
  );
}

export default function ConditionCategorySection({
  title,
  emoji,
  description,
  icon: Icon,
  initial,
  more,
}: ConditionCategory) {
  return (
    <div>
      <div className="flex items-start gap-4 mb-8">
        <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
          <Icon size={22} className="text-white" />
        </div>
        <div className="min-w-0">
          <h2 className="font-heading font-bold text-neutral-900 text-2xl mb-1.5 flex items-center gap-2">
            <span aria-hidden="true">{emoji}</span>
            <span>{title}</span>
          </h2>
          <p className="text-neutral-500 leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {initial.map((item) => (
          <ConditionCard key={item.name} {...item} />
        ))}
        {more?.map((item) => (
          <ConditionCard key={item.name} {...item} />
        ))}
      </div>
    </div>
  );
}
