import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="site_container py-4">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {/* Home */}
        <li className="flex items-center">
          <Link
            href="/"
            aria-label="Home"
            className="inline-flex items-center text-muted-foreground transition-colors hover:text-primary"
          >
            <Home size={16} />
          </Link>
        </li>

        {/* Breadcrumb Items */}
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li
              key={`${item.label}-${index}`}
              className="flex items-center gap-2"
            >
              <ChevronRight
                size={14}
                aria-hidden="true"
                className="shrink-0 text-muted-foreground"
              />

              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="text_description transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className="font-semibold text-foreground"
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
