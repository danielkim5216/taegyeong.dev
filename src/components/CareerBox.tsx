import React from "react";

interface CareerBoxProps {
  name: string;
  icon?: React.ReactNode;
  position: string;
  startDate: string;
  endDate: string;
  description?: string;
  links?: {
    url: string;
    icon?: React.ReactNode;
  }[];
}

export function CareerBox({
  name,
  icon,
  position,
  startDate,
  endDate,
  description,
  links,
}: CareerBoxProps) {
  return (
    <div className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 space-y-2">
      <div className="flex flex-row items-center w-full">
        <div className="flex items-center gap-2 text-lg font-semibold">
          {icon && <span>{icon}</span>}
          <span>{name}</span>
        </div>
        <div className="flex-1" />
        {links && (
          <div className="flex flex-row items-center space-x-1.5">
            {links.map((value, index) => (
              <span key={index}>{value.icon}</span>
            ))}
          </div>
        )}
      </div>
      <p className="text-sm font-medium text-violet-600 dark:text-violet-200">
        {position} | {startDate} ~ {endDate}
      </p>
      {description && (
        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}