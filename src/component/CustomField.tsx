import { useState, type FC } from "react";
import { Controller } from "react-hook-form";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

type Props = {
  placeholder: string;
  label: string;
  name: string;
  control: any;
  type: "email" | "password" | "text" | "number";
};

const CustomField: FC<Props> = ({
  name,
  control,
  label,
  placeholder,
  type = "text",
}) => {
  const [showPass, setShowPass] = useState(false);
  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { value, onChange, onBlur } }) => {
        return (
          <div className="flex flex-col w-full">
            <label>{label}</label>
            <div className="border border-1-blue-900 p-1 rounded bg-red-100">
              <input
                className="border-0 outline-none focus:ring-0 active:border-0"
                type={
                  showPass ? "text" : type === "password" ? "password" : type
                }
                placeholder={placeholder}
                onChange={onChange}
                onBlur={onBlur}
                value={value}
              />
              {type === "password" && (
                <button type="button" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <FaEye /> : <FaEyeSlash />}
                </button>
              )}
            </div>
          </div>
        );
      }}
    />
  );
};

export default CustomField;
