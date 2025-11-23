import { useForm } from "react-hook-form";
import {
  CustomButton,
  CustomContainer,
  CustomField,
  CustomText,
} from "../component";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  // nagivate hook
  const navigate = useNavigate();

  // signup form setup
  const { handleSubmit, control } = useForm({
    defaultValues: { firstName: "", lastName: "", email: "", password: "" },
  });

  const onsubmit = (value: any) => {
    console.log(value);
    navigate("/home");
  };

  return (
    <CustomContainer alignment="center" direction="vertical">
      <CustomText variant="h1" alginment="center">
        Sign Up
      </CustomText>
      <form onSubmit={handleSubmit(onsubmit)}>
        <CustomContainer alignment="center" direction="vertical">
          <CustomField
            name="firstName"
            type="text"
            placeholder="Enter Your First Name"
            label="First Name"
            control={control}
          />
          <CustomField
            name="lastName"
            type="text"
            placeholder="Enter Your Last Name"
            label="Last Name"
            control={control}
          />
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
          <CustomField
            name="conformPassword"
            type="password"
            placeholder="Renter Your password"
            label="Conform Password"
            control={control}
          />
          <CustomButton type="submit">Signup</CustomButton>
        </CustomContainer>
      </form>
    </CustomContainer>
  );
};

export default SignUp;
