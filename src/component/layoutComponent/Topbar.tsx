import { CustomDropDown, CustomSearchField } from "../index";
import { CgProfile } from "react-icons/cg";
import { IoIosNotifications } from "react-icons/io";

const Topbar = () => {
  return (
    <div className="w-full h-[50px] bg-blue-500 flex items-center justify-between px-3">
      <div>Logo</div>
      <div>menu</div>
      <div className="h-full flex gap-4 items-center">
        <div>
          <CustomSearchField />
        </div>
        <div className="h-full flex items-center justify-between gap-2">
          <div>
            <CustomDropDown>
              <IoIosNotifications className="w-[20px] h-[20px]" />
            </CustomDropDown>
          </div>
          <div>
            <CustomDropDown>
              <CgProfile className="w-[20px] h-[20px]" />
            </CustomDropDown>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
