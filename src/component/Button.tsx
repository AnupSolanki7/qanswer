import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  children = "Submit Now",
  className = "",
  ...props
}) => {
  return (
    <button
      type="submit"
      className={`button-bg cursor-pointer flex items-center justify-start gap-2 text-white text-sm font-sora px-10 py-3 rounded-full font-semibold mt-2 transition-all duration-200 hover:from-[#056d3d] hover:to-[#b3d96f] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
