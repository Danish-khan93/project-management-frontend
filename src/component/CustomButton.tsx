import type { FC, ReactNode } from "react";

type Props = {
  children: ReactNode;
  handleClick?: () => void;
  type: "button" | "submit";
};

const CustomButton: FC<Props> = ({
  children,
  type = "button",
  handleClick,
}) => {
  return (
    <button
      onClick={handleClick}
      className="px-2 py-1 bg-green-400 rounded-sm w-full max-w-sm m-3"
      type={type}
    >
      {children}
    </button>
  );
};

export default CustomButton;
