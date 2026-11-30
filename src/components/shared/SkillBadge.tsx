import type { LucideIcon } from 'lucide-react';

interface SkillBadgeProps {
  name: string;
  Icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>>;
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  color?: string;
}

export default function SkillBadge({ name, Icon, level }: SkillBadgeProps) {
  return (
    <div className="p-4 rounded-xl bg-[#11141c] border border-white/[0.08] hover:border-white/[0.16] transition-colors duration-150 flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-[#1a1e28] flex items-center justify-center shrink-0">
        <Icon className="h-4 w-4 text-[#a3a9b8]" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-medium text-[#eef0f5] truncate">{name}</h3>
        {level && (
          <p className="text-xs text-[#7a8296] truncate">{level}</p>
        )}
      </div>
    </div>
  );
}
