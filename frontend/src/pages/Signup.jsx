import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";
import { useState } from "react";
import { User, Mail, Lock, Shield } from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const SignupSchema = Yup.object({
    name: Yup.string().min(3, "Too Short").required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),
    role: Yup.string().required("Select a role"),
  });

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex relative flex-col justify-center items-center bg-gradient-to-br from-purple-700 to-indigo-800 text-white p-10 overflow-hidden">
        
        <h1 className="text-5xl font-extrabold mb-4 tracking-tight">
          Join Us 🚀
        </h1>

        <p className="text-lg text-white/80 text-center max-w-md">
          Create your account and start managing everything with a powerful dashboard.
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
            <h2 className="text-3xl font-bold text-gray-800">
              Create Account
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Fill the details to get started
            </p>
          </div>

          <Formik
            initialValues={{ name: "", email: "", password: "", role: "" }}
            validationSchema={SignupSchema}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                await API.post("/auth/signup", values);

                const result = await Swal.fire({
                  title: "Signup Successful 🎉",
                  text: "Your account has been created",
                  icon: "success",
                  confirmButtonText: "Continue",
                });

                if (result.isConfirmed) {
                  navigate("/login");
                }
              } catch (err) {
                Swal.fire({
                  title: "Signup Failed",
                  text: err.response?.data?.msg || "Something went wrong",
                  icon: "error",
                });
              }

              setSubmitting(false);
            }}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-5">

                {/* NAME */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-3 text-gray-400" size={18} />
                    <Field
                      name="name"
                      placeholder="Enter your name"
                      className="w-full pl-10 p-3 border rounded-lg bg-white/70 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-200 shadow-sm"
                    />
                  </div>
                  <ErrorMessage name="name" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                    <Field
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      className="w-full pl-10 p-3 border rounded-lg bg-white/70 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-200 shadow-sm"
                    />
                  </div>
                  <ErrorMessage name="email" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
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

                  <ErrorMessage name="password" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                {/* ROLE */}
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Role
                  </label>
                  <div className="relative mt-1">
                    <Shield className="absolute left-3 top-3 text-gray-400" size={18} />
                    <Field
                      as="select"
                      name="role"
                      className="w-full pl-10 p-3 border rounded-lg bg-white/70 focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none transition-all duration-200 shadow-sm"
                    >
                      <option value="">Select Role</option>
                      <option value="admin">Admin</option>
                      <option value="user">User</option>
                    </Field>
                  </div>
                  <ErrorMessage name="role" component="div" className="text-red-500 text-sm mt-1" />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all duration-200"
                >
                  {isSubmitting ? "Creating..." : "Create Account"}
                </button>
              </Form>
            )}
          </Formik>

          {/* FOOTER */}
          <p className="text-center text-gray-500 mt-6 text-sm">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-indigo-600 font-semibold cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}