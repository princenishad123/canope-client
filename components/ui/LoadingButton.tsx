
import { Loader2, ArrowRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface CustomButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  isLoading?: boolean;
  loadingText?: string;
  showArrow?: boolean;
  icon?: ReactNode;
}

const LoadingButton = ({
  text = "Continue",
  isLoading = false,
  loadingText = "Please wait...",
  showArrow = true,
  icon,
  disabled,
  className = "",
  type = "submit",
  ...props
}: CustomButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#0160fd] px-6 py-4 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0150d4] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${className}`}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        <>
          {text}
          {icon ? (
            icon
          ) : showArrow ? (
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          ) : null}
        </>
      )}
    </button>
  );
};

export default LoadingButton;
