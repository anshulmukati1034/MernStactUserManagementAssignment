import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import Swal from "sweetalert2";

export default function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  // ✅ Validation Schema
  const LoginSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Welcome Back 👋
        </h2>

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

              // Popup with OK button
              const result = await Swal.fire({
                title: "Login Successful 🎉",
                text: `Welcome ${user.name}`,
                icon: "success",
                confirmButtonText: "OK",
              });

              // Navigate only after OK click
              if (result.isConfirmed) {
                if (user.role === "admin") {
                  navigate("/dashboard");
                } else {
                  navigate("/user-dashboard");
                }
              }
            } catch (err) {
              Swal.fire({
                title: "Login Failed",
                text: "Invalid email or password",
                icon: "error",
              });
            }

            setSubmitting(false);
          }}
        >
          {({ isSubmitting }) => (
            <Form className="space-y-4">
              {/* Error Message */}
              {error && (
                <div className="bg-red-100 text-red-600 p-2 rounded text-sm text-center">
                  {error}
                </div>
              )}

              {/* Email */}
              <div>
                <Field
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Password */}
              <div>
                <Field
                  name="password"
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>
            </Form>
          )}
        </Formik>

        {/* Redirect */}
        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-blue-600 cursor-pointer font-semibold"
          >
            Signup
          </span>
        </p>
      </div>
    </div>
  );
}
