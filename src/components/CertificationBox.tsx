import React from "react";

interface CertificationBoxProps {
  name: string;
  issuer: string;
  date: string;
}

export function CertificationBox({ name, issuer, date }: CertificationBoxProps) {
  return (
    <div className="p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
      <div>
        <h3 className="font-semibold text-lg mb-1">{name}</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{issuer}</p>
      </div>
      <p className="text-xs font-medium text-violet-600 dark:text-violet-200 mt-4">{date}</p>
    </div>
  );
}