"use client";

import { useFormik } from "formik";
import * as Yup from "yup";

export default function LoginPage() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Required"),
      password: Yup.string().required("Required"),
    }),
    onSubmit: (values) => {
      console.log("LOGIN DATA:", values);
      // энд backend рүү login request явуулна
    },
  });

  const { values, handleChange, handleBlur, errors, touched } = formik;

  return (
    <div className="flex h-full overflow-hidden bg-white">
      <div className="flex items-center justify-center w-1/2">
        <div className="w-full max-w-[416px]">
          <div className="mb-6" />
          <img src="/Icon-Button.png" alt="Back" />

          <h1 className="font-semibold text-2xl mb-2">Log in</h1>
          <p className="text-[#71717A] mb-6">
            Log in to enjoy your favorite dishes.
          </p>

          <form onSubmit={formik.handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              className={`w-[416px] px-3 py-2 rounded-md border bg-white text-sm
                focus:outline-none focus-visible:ring-2
                ${
                  errors.email && touched.email
                    ? "border-red-300 focus-visible:ring-red-300"
                    : "border-[#E4E4E7] focus-visible:ring-[#18181B]"
                }`}
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <div className="h-5 mb-4">
              {errors.email && touched.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            <input
              type="password"
              name="password"
              placeholder="Password"
              className={`w-[416px] px-3 py-2 rounded-md border bg-white text-sm
                focus:outline-none focus-visible:ring-2
                ${
                  errors.password && touched.password
                    ? "border-red-300 focus-visible:ring-red-300"
                    : "border-[#E4E4E7] focus-visible:ring-[#18181B]"
                }`}
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <div className="h-5 mb-4">
              {errors.password && touched.password && (
                <p className="text-red-500 text-sm">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-[416px] h-9 mb-6 rounded-md bg-[#18181B] text-white text-sm font-medium cursor-pointer"
            >
              Let&apos;s Go
            </button>
          </form>

          <p className="text-[#71717A] text-center">
            Don&apos;t have an account?{" "}
            <a href="/sign-up" className="text-[#2563EB] cursor-pointer">
              Sign up
            </a>
          </p>
        </div>
      </div>

      <div className="w-1/2 h-screen p-4">
        <img
          src="/Delivery.png"
          alt="auth illustration"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
    </div>
  );
}
