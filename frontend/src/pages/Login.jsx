import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import Swal from "sweetalert2";
import { Mail, Lock } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const LoginSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),
  });

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* LEFT SIDE */}
      <div className="hidden lg:flex relative flex-col justify-center items-center bg-gradient-to-br from-indigo-700 to-purple-800 text-white p-10 overflow-hidden">
        <h1 className="text-5xl font-extrabold mb-4 tracking-tight">
          Welcome Back 👋
        </h1>

        <p className="text-lg text-white/80 text-center max-w-md">
          Manage your dashboard, track activity and control everything in one
          place.
        </p>

        {/* Glow Effects */}
        <div className="absolute bottom-10 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-10 w-72 h-72 bg-indigo-400/20 rounded-full blur-3xl"></div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center bg-gradient-to-br from-gray-100 via-indigo-100 to-purple-100 px-6">
        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl p-8 border border-white/30">
          {/* Header */}
          <div className="mb-6 text-center">
            <h2 className="text-3xl font-bold text-gray-800">Login</h2>
            <p className="text-gray-500 text-sm mt-1">
              Enter your credentials to continue
            </p>
          </div>

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={LoginSchema}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                setError("");

                const res = await API.post("/auth/login", values);

                const { token, user } = res.data;

                sessionStorage.setItem("token", token);
                sessionStorage.setItem("name", user.name);
                sessionStorage.setItem("role", user.role);
                sessionStorage.setItem("userId", user._id);

                await Swal.fire({
                  title: "Login Successful",
                  text: `Welcome ${user.name}`,
                  icon: "success",
                  confirmButtonText: "Continue",
                });

                navigate(
                  user.role === "admin" ? "/dashboard" : "/user-dashboard",
                );
              } catch (err) {
                console.log("Login Error:", err);

                const status = err?.response?.status;
                const message = err?.response?.data?.msg;

                // INACTIVE USER
                if (status === 403) {
                  setError(message || "Account inactive");

                  Swal.fire({
                    title: "Account Inactive",
                    text:
                      message || "Your account is deactivated. Contact admin.",
                    icon: "warning",
                  });

                  //  INVALID CREDENTIALS (wrong email/password)
                } else if (status === 400 || status === 401) {
                  setError(message || "Invalid email or password");

                  Swal.fire({
                    title: "Login Failed",
                    text: message || "Invalid email or password",
                    icon: "error",
                  });

                  // SERVER ERROR
                } else {
                  setError("Something went wrong. Please try again later.");

                  Swal.fire({
                    title: "Server Error",
                    text: "Please try again later.",
                    icon: "error",
                  });
                }
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-5">
                {/* ERROR */}
                {error && (
                  <div className="bg-red-100 text-red-600 p-2 rounded-lg text-sm text-center border border-red-200">
                    {error}
                  </div>
                )}

                {/* EMAIL */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <div className="relative mt-1">
                    <Mail
                      className="absolute left-3 top-3 text-gray-400"
                      size={18}
                    />
                    <Field
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      className="w-full pl-10 p-3 border rounded-lg bg-white/70 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-200 shadow-sm"
                    />
                  </div>
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <div className="relative mt-1">
                    <Lock
                      className="absolute left-3 top-3 text-gray-400"
                      size={18}
                    />
                    <Field
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="w-full pl-10 pr-10 p-3 border rounded-lg bg-white/70 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-200 shadow-sm"
                    />

                    {/* SHOW/HIDE */}
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? "🙈" : "👁"}
                    </button>
                  </div>

                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-sm mt-1"
                  />
                </div>

                {/* FORGOT PASSWORD */}
                <div className="text-right text-sm">
                  <span
                    onClick={() => navigate("/forgot-password")}
                    className="text-indigo-600 cursor-pointer hover:underline"
                  >
                    Forgot Password?
                  </span>
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all duration-200"
                >
                  {isSubmitting ? "Logging in..." : "Login"}
                </button>
              </Form>
            )}
          </Formik>

          {/* FOOTER */}
          <p className="text-center text-gray-500 mt-6 text-sm">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-indigo-600 font-semibold cursor-pointer hover:underline"
            >
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
