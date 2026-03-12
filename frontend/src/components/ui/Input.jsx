import { cn } from "../../utils/cn";

export function Input({ className, icon: Icon, ...props }) {
  return (
    <div className="relative w-full">
      {Icon && (
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-slate-400" />
        </div>
      )}
      <input
        className={cn(
          "block w-full rounded-xl border-slate-200 py-3.5 px-4 text-slate-800 placeholder-slate-400 bg-slate-50 shadow-sm transition-all duration-200 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:text-base border outline-none",
          Icon && "pl-11",
          className
        )}
        {...props}
      />
    </div>
  );
}