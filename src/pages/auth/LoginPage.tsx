import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "../../components/common/Button";
import Input from "../../components/common/Input";

import { useAppDispatch } from "../../hooks/reduxHooks";
import { loginSuccess } from "../../features/auth/authSlice";
import toast from "react-hot-toast";

import {
  loginSchema,
  type LoginFormData,
} from "../../validations/authValidation";

const LoginPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData) => {
    //console.log("Login Data:", data);

    dispatch(
      loginSuccess({
        user: {
          id: 1,
          name: "Raman",
          email: data.email,
          role: "ADMIN",
        },
        token: "dummy-jwt-token",
      })
    );
    toast.success("Login Successful");

    navigate("/");
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border p-8">
      <h1 className="text-3xl font-bold text-center mb-2">
        Login
      </h1>

      <p className="text-gray-500 text-center mb-6">
        Welcome back to E-Shop
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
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

        <Button
          title="Login"
          className="w-full"
        />
      </form>

      <p className="text-center text-sm text-gray-500 mt-6">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="text-blue-600 font-medium"
        >
          Register
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;