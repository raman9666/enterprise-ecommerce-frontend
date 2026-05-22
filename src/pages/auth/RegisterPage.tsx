import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import toast from "react-hot-toast";

import {
  registerSchema,
  type RegisterFormData,
} from "../../validations/authValidation";

const RegisterPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (_data: RegisterFormData) => {

    //console.log("Register Data:", data);

    toast.success("Account created successfully");

    navigate("/login");
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border p-8">
      <h1 className="text-3xl font-bold text-center mb-2">
        Create Account
      </h1>

      <p className="text-gray-500 text-center mb-6">
        Join E-Shop today
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <Input
          label="Full Name"
          placeholder="Enter full name"
          registration={register("name")}
          error={errors.name?.message}
        />

        <Input
          label="Email"
          type="email"
          placeholder="Enter email"
          registration={register("email")}
          error={errors.email?.message}
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter password"
          registration={register("password")}
          error={errors.password?.message}
        />

        <Input
          label="Confirm Password"
          type="password"
          placeholder="Confirm password"
          registration={register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />

        <Button
          title="Create Account"
          className="w-full"
        />
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Already have an account?{" "}
        <Link
          to="/login"
          className="text-blue-600 font-medium"
        >
          Login
        </Link>
      </p>
    </div>
  );
};

export default RegisterPage;