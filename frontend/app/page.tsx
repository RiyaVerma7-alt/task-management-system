"use client";

import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);

  const continueAsGuest = () => {
    setLoading(true);

    localStorage.setItem(
      "guestUser",
      JSON.stringify({
        name: "Guest",
        isGuest: true,
      })
    );

    window.location.href = "/dashboard";
  };

  const loginWithGoogle = () => {
    alert("Google login will be connected with the backend.");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fafafa] px-4 py-8 text-[#171717] dark:bg-[#0d0d0d] dark:text-white">

      <div className="w-full max-w-[390px]">

        {/* LOGIN CARD */}

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-[#171717] sm:p-7">

          {/* BRAND */}

          <div className="mb-8 text-center">

            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#171717] text-sm font-bold text-white dark:bg-white dark:text-[#171717]">
              T
            </div>

            <h1 className="mt-4 text-xl font-bold tracking-tight">
              TaskFlow
            </h1>

            <p className="mt-1 text-xs text-gray-500">
              Simple task management
            </p>

          </div>

          {/* HEADING */}

          <div className="text-center">

            <h2 className="text-lg font-semibold">
              Let&apos;s get back on track
            </h2>

            <p className="mt-2 text-xs leading-5 text-gray-500">
              Enter your email below to log in to your account.
            </p>

          </div>

          {/* GUEST LOGIN */}

          <button
            type="button"
            onClick={continueAsGuest}
            disabled={loading}
            className="mt-6 flex h-10 w-full items-center justify-center rounded-full bg-[#171717] px-4 text-xs font-medium text-white transition hover:bg-black active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-[#171717] dark:hover:bg-gray-100"
          >
            {loading ? "Please wait..." : "Continue as Guest"}
          </button>

          {/* DIVIDER */}

          <div className="my-5 flex items-center gap-3">

            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />

            <span className="text-[10px] text-gray-400">
              OR
            </span>

            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />

          </div>

          {/* GOOGLE LOGIN */}

          <button
            type="button"
            onClick={loginWithGoogle}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-4 text-xs font-medium text-[#171717] transition hover:bg-gray-50 active:scale-[0.99] dark:border-gray-700 dark:bg-[#111111] dark:text-white dark:hover:bg-gray-900"
          >

            <span className="text-sm font-bold">
              G
            </span>

            Login with Google

          </button>

        </div>

        {/* TERMS */}

        <p className="mx-auto mt-4 max-w-[330px] text-center text-[9px] leading-4 text-gray-400">

          By continuing, you agree to our{" "}

          <button
            type="button"
            className="underline underline-offset-2 hover:text-gray-600"
          >
            Terms of Service
          </button>

          {" "}and{" "}

          <button
            type="button"
            className="underline underline-offset-2 hover:text-gray-600"
          >
            Privacy Policy
          </button>

          .

        </p>

      </div>

    </main>
  );
}