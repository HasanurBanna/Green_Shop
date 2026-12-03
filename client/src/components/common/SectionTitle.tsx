import type { HTMLAttributes, ReactNode } from "react";

interface SectionTitleProps extends HTMLAttributes<HTMLDivElement> {
  subtitle?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  align?: "left" | "center";
}

export default function SectionTitle({
  subtitle,
  title,
  description,
  action,
  align = "left",
  className = "",
  ...props
}: SectionTitleProps) {
  return (
    <div
      className={`section_header ${
        align === "center"
          ? "flex-col items-center text-center"
          : "flex-row items-end justify-between"
      } ${className}`}
      {...props}
    >
      <div className="section_title-group">
        {subtitle && <span className="text_overline">{subtitle}</span>}

        <h2 className="heading_lg">{title}</h2>

        {description && <p className="text_description">{description}</p>}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
