import { cn } from "../../utils/cn";

export function Card({ className, children, hoverable = false, ...props }) {
  return (
    <div 
      className={cn(
        "bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden",
        hoverable && "transition-shadow hover:shadow-md hover:border-slate-300",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}