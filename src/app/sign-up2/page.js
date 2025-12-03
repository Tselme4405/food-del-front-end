"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { useSearchParams, useRouter } from "next/navigation";

export default function SignupStep2Page() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      password: Yup.string()
        .max(30, "30-аас бага байх ёстой")
        .min(8, "8-аас дээш байх ёстой")
        .matches(/[a-zA-Z]/, "Үсэг агуулах ёстой")
        .matches(/[0-9]/, "Тоон тэмдэг агуулах ёстой")
        .matches(/[^a-zA-Z0-9]/, "Тэмдэгт (special character) агуулах ёстой")
        .required("Required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Password not correct")
        .required("Required"),
    }),
    onSubmit: async (values) => {
      // энд email + password ашиглаад backend рүү явуулна
      console.log("SIGN UP DATA:", { email, ...values });

      // түр зуур log-in руу шууд явуулъя
      router.push("/log-in");
    },
  });

  const { values, handleChange, handleBlur, errors, touched } = formik;

  const password = values.password || "";
  const hasLetters = /[a-zA-Z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSpecial = /[^a-zA-Z0-9]/.test(password);

  let strength = "weak";
  if (password.length >= 8 && hasLetters && hasNumbers && hasSpecial) {
    strength = "strong";
  } else if (password.length >= 6 && hasLetters && hasNumbers) {
    strength = "medium";
  }

  const confirmError =
    touched.confirmPassword && errors.confirmPassword ? true : false;

  return (
    <div className="flex h-full overflow-hidden bg-white">
      <div className="flex items-center justify-center w-1/2">
        <div className="w-full max-w-[416px]">
          <div className="mb-6" />
          <img
            src="/Icon-Button.png"
            alt="Back"
            className="cursor-pointer"
            onClick={() => router.push("/sign-up")}
          />

          <h1 className="font-semibold text-2xl mb-2">
            Create a strong password
          </h1>
          <p className="text-[#71717A] mb-6">
            Create a strong password with letters, numbers.
          </p>

          <form onSubmit={formik.handleSubmit}>
            {/* Password */}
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

            <div className="relative h-5 mb-4">
              {errors.password && touched.password && (
                <p className="absolute left-0 top-0 text-red-500 text-sm">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Strength message */}
            <div className="relative h-5 mb-4">
              {password.length > 0 && (
                <p className="absolute left-0 top-0 text-sm">
                  {strength === "weak" && "Weak password (too easy)"}
                  {strength === "medium" && "Medium password strength"}
                  {strength === "strong" && "Strong password"}
                </p>
              )}
            </div>

            {/* Confirm */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm"
              className={`w-[416px] px-3 py-2 rounded-md border bg-white text-sm
                focus:outline-none focus-visible:ring-2
                ${
                  confirmError
                    ? "border-red-300 focus-visible:ring-red-300"
                    : "border-[#E4E4E7] focus-visible:ring-[#18181B]"
                }`}
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <div className="relative h-5 mb-4">
              {confirmError && (
                <p className="absolute left-0 top-0 text-red-500 text-sm">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={!!errors.password || !!errors.confirmPassword}
              className={`w-[416px] h-9 mb-6 rounded-md text-sm font-medium
                ${
                  !!errors.password || !!errors.confirmPassword
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-[#18181B] text-white cursor-pointer"
                }`}
            >
              Let&apos;s Go
            </button>
          </form>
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
