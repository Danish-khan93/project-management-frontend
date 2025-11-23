import type { FC, ReactNode } from "react";

type Props = {
  children: ReactNode;
  alignment?: "left" | "right" | "center";
  direction?: "vertical" | "horizontal";
};

const CustomContainer: FC<Props> = ({
  children,
  alignment = "left",
  direction = "horizontal",
}) => {
  const alginStyle = {
    horizontal: {
      center: "justify-center",
      right: "justify-end",
      left: "justify-start",
    },
    vertical: {
      center: "items-center",
      right: "items-end",
      left: "items-start",
    },
  };

  const directionStyle = {
    vertical: "flex-col",
    horizontal: "flex-row",
  };

  return (
    <div
      className={`flex ${directionStyle[direction]} ${alginStyle[direction][alignment]} p-2 w-full`}
    >
      {children}
    </div>
  );
};

export default CustomContainer;
