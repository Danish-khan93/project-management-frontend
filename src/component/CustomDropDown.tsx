import { useState, type FC, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const CustomDropDown: FC<Props> = ({ children }) => {
  const [showMenu, setShowMenu] = useState(false);

  const handleClick = () => {
    setShowMenu(!showMenu);
  };
  return (
    <>
      <button onClick={handleClick}>{children}</button>
      {showMenu && (
        <div className="shadow-xl absolute top-[50px] right-0 w-[250px] h-[85%] bg-red-500">
          danish
        </div>
      )}
    </>
  );
};

export default CustomDropDown;
