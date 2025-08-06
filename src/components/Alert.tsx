import React from "react";

export type AlertVariant = "default" | "destructive";

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ variant = "default", className = "", ...props }, ref) => {
    const baseClasses =
      "relative w-full rounded-lg border p-4 " +
      "[&>svg~*]:pl-7 [&>svg+div]:-translate-y-1 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4";

    const variantClasses: Record<AlertVariant, string> = {
      default: "bg-background text-foreground",
      destructive:
        "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
    };

    const combinedClasses = [baseClasses, variantClasses[variant], className]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} role="alert" className={combinedClasses} {...props} />
    );
  },
);
Alert.displayName = "Alert";

export type AlertTitleProps = React.HTMLAttributes<HTMLHeadingElement>;
export const AlertTitle = React.forwardRef<HTMLHeadingElement, AlertTitleProps>(
  ({ className = "", ...props }, ref) => (
    <h5
      ref={ref}
      className={["mb-1 font-medium leading-none tracking-tight", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  ),
);
AlertTitle.displayName = "AlertTitle";

export type AlertDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;
export const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  AlertDescriptionProps
>(({ className = "", ...props }, ref) => (
  <div
    ref={ref}
    className={["text-sm [&_p]:leading-relaxed", className]
      .filter(Boolean)
      .join(" ")}
    {...props}
  />
));
AlertDescription.displayName = "AlertDescription";
