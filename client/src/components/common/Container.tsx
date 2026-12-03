import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type ContainerOwnProps = {
  children: ReactNode;
  className?: string;
};

type ContainerProps<T extends ElementType = "div"> = ContainerOwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof ContainerOwnProps | "as">;

export default function Container<T extends ElementType = "div">({
  as,
  children,
  className,
  ...props
}: ContainerProps<T>) {
  const Component = as ?? "div";

  return (
    <Component
      className={["site_container", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </Component>
  );
}
