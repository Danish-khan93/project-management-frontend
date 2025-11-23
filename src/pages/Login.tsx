import { useNavigate } from "react-router-dom";
import {
  CustomButton,
  CustomContainer,
  CustomField,
  CustomText,
} from "../component";
import { useForm } from "react-hook-form";

const Login = () => {
  const navigate = useNavigate();

  // login form setup
  const { handleSubmit, control } = useForm({
    defaultValues: { email: "", password: "" },
  });

  const onsubmit = (value: any) => {
    console.log(value);
    navigate("/home");
  };

  return (
    <CustomContainer alignment="center" direction="vertical">
      <CustomText variant="h1" alginment="center">
        Login
      </CustomText>
      <form onSubmit={handleSubmit(onsubmit)}>
        <CustomContainer alignment="center" direction="vertical">
          <CustomField
            name="email"
            type="email"
            placeholder="Enter Your email"
            label="Email"
            control={control}
          />
          <CustomField
            name="password"
            type="password"
            placeholder="Enter Your password"
            label="Password"
            control={control}
          />
          <CustomButton type="submit">Login</CustomButton>
        </CustomContainer>
      </form>
    </CustomContainer>
  );
};

export default Login;
