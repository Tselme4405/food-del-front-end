"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Required"),
    }),
    onSubmit: (values) => {
      // 2-р алхам руу email-ээ query-аар дамжуулна
      router.push(`/sign-up2?email=${encodeURIComponent(values.email)}`);
    },
  });

  const { values, handleChange, handleBlur, errors, touched } = formik;
  const validEmail = /^\S+@\S+\.\S+$/.test(values.email);

  return (
    <div className="flex h-full overflow-hidden bg-white">
      <div className="flex items-center justify-center w-1/2">
        <div className="w-full max-w-[416px]">
          <div className="mb-6" />
          <img src="/Icon-Button.png" alt="Back" />
          <div className="mb-6">
            <h1 className="text-[#09090B] font-inter text-2xl font-semibold leading-8 ">
              Create your account
            </h1>
            <p className="text-[#71717A]">
              Sign up to explore your favorite dishes.
            </p>
          </div>

          <form onSubmit={formik.handleSubmit}>
            <div className="relative mb-2">
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                className={`text-[#71717A] font-inter text-sm font-normal leading-5 pl-3 w-[416px] rounded-md border border-[#E4E4E7] bg-white px-3 py-2
                focus:outline-none focus-visible:ring-2
                ${
                  errors.email && touched.email
                    ? "border-red-300 focus-visible:ring-red-300"
                    : "focus-visible:ring-[#18181B]"
                }`}
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>

            <div className="h-5 mb-4">
              {errors.email && touched.email && (
                <p className="text-red-500 text-sm">
                  Invalid email. Use a format like example@email.com
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={!!errors.email || !validEmail}
              className={`w-[416px] h-9 mb-6 rounded-md text-sm font-medium
                ${
                  !!errors.email || !validEmail
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-[#18181B] text-white cursor-pointer"
                }`}
            >
              Let&apos;s Go
            </button>
          </form>

          <p className="text-[#71717A] text-center">
            Already have an account?{" "}
            <a href="/log-in" className="text-[#2563EB] cursor-pointer">
              Log in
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
