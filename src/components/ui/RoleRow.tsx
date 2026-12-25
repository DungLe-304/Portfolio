import type { ReactNode } from "react";

interface RoleRowProps {
  period: string;
  title: string;
  org: string;
  children?: ReactNode;
}

// One dated line on the wall: when on the left, what on the right.
export default function RoleRow({ period, title, org, children }: RoleRowProps) {
  return (
    <li className="grid gap-x-8 gap-y-1 border-t-2 border-ink/15 py-6 md:grid-cols-[13rem_minmax(0,1fr)]">
      <p className="text-muted md:pt-1">{period}</p>
      <div>
        <h3 className="font-display text-item-title font-bold">{title}</h3>
        <p className="mt-0.5 font-medium text-muted">{org}</p>
        {children}
      </div>
    </li>
  );
}
