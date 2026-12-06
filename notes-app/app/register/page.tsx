"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerUser } from "../actions/users";

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, {
    errors: {},
  });

  const inputStyle =
    "mt-2 w-full rounded-lg border border-gray-600 bg-gray-800 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30";

  return (
    <main className="flex min-h-[80vh] items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-gray-700 bg-gray-900 p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">Create an account</h1>
          <p className="mt-2 text-gray-400">
            Join BlogSpace and share your favourite blogs.
          </p>
        </div>

        <form action={formAction} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-semibold text-gray-200"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="Choose a username"
              className={inputStyle}
              defaultValue={state.values?.username ?? ""}
            />
            {state.errors.username && (
              <p
                data-testid="username-error"
                className="mt-2 text-sm text-red-400"
              >
                {state.errors.username}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-200"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              className={inputStyle}
              defaultValue={state.values?.name ?? ""}
            />
            {state.errors.name && (
              <p className="mt-2 text-sm text-red-400">{state.errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-200"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Choose a password"
              className={inputStyle}
            />
            {state.errors.password && (
              <p className="mt-2 text-sm text-red-400">
                {state.errors.password}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="passwordConfirm"
              className="block text-sm font-semibold text-gray-200"
            >
              Confirm Password
            </label>
            <input
              id="passwordConfirm"
              name="passwordConfirm"
              type="password"
              placeholder="Re-enter your password"
              className={inputStyle}
            />
            {state.errors.passwordConfirm && (
              <p
                data-testid="passwordConfirm-error"
                className="mt-2 text-sm text-red-400"
              >
                {state.errors.passwordConfirm}
              </p>
            )}
          </div>

          <button
            type="submit"
            data-testid="register-button"
            className="w-full rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-400 hover:text-blue-300 hover:underline"
          >
            Login here
          </Link>
        </p>
      </div>
    </main>
  );
}
