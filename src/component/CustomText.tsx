import type { FC, ReactNode } from "react";
import type { JSX } from "react";
const tags = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  p: "p",
};

type Props = {
  // keyof typeof is mean variant is only the type of keys in given object
  variant?: keyof typeof tags;
  children: ReactNode;
  alginment?: "center" | "left" | "right";
};

const CustomText: FC<Props> = ({
  variant = "p",
  children,
  alginment = "left",
}) => {
  const alginStyle = {
    center: "text-center",
    left: "text-left",
    right: "text-right",
  };

  const fontStyle = {
    h1: `text-3xl font-bold`,
    h2: `text-2xl font-semibold`,
    h3: `text-xl font-medium`,
    h4: `text-base font-medium`,
    h5: `text-sm font-normal`,
    p: `text-sm font-normal`,
  };

  const Tag = tags[variant] as keyof JSX.IntrinsicElements;

  return (
    <Tag className={`${fontStyle[variant]} ${alginStyle[alginment]}`}>
      {children}
    </Tag>
  );
};

export default CustomText;
