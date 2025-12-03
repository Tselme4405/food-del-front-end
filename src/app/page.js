"use client";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation"; // ✅ app router-д зөв import
import SignupPage from "./sign-up/SignupPage";

import Signup2 from "./sign-up2/page";
// import Login from "./log-in/page"; // Login бэлэн болмогц path-аа зөвлөөд асаа

export default function Home() {
  const router = useRouter(); // ✅ hook-оо компонент дотор дуудах ёстой
  const [step, setStep] = useState(1);

  const increaseStep = () => setStep((prev) => prev + 1);
  const reduceStep = () => setStep((prev) => prev - 1);

  // ✅ Yup schema
  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required("Required"),
    password: Yup.string()
      .max(30, "30aas baga baih yostoi")
      .min(8, "8 aas deesh baih yostoi")
      .matches(/[a-zA-Z]/, "Useg aguulah ystoi")
      .matches(/[0-9]/, "too aguulah ystoi")
      .matches(/[^a-zA-Z0-9]/, "temdeg aguulah ystoi")
      .required("Required"),
    confirmPassword: Yup.string().oneOf(
      [Yup.ref("password"), null],
      "Password not correct"
    ),
  });

  // ✅ хэрэглэгч үүсгэх функц
  const createUser = async (email, password) => {
    try {
      const response = await axios.post(
        "http://localhost:999/authentication/sign-up",
        { email, password }
      );
      console.log("signup response:", response.data);
      router.push("/log-in");
    } catch (err) {
      console.error("signup error:", err);
    } finally {
      console.log("finished");
    }
  };

  // ✅ Formik
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      const { email, password } = values;
      await createUser(email, password);
      alert(JSON.stringify(values, null, 2));
    },
  });

  return (
    <div className="w-screen h-screen">
      {step === 1 && <SignupPage increaseStep={increaseStep} formik={formik} />}

      {step === 2 && (
        <Signup2
          increaseStep={increaseStep}
          reduceStep={reduceStep}
          formik={formik}
        />
      )}

      {/* Login component-оо дараа нь бэлэн болгочихвол энд нь оруулна */}
      {/* 
      {step === 3 && (
        <Login
          increaseStep={increaseStep}
          reduceStep={reduceStep}
          formik={formik}
        />
      )}
      */}
    </div>
  );
}
