
"use client";

import { useActionState } from "react";
import { registerUser } from "../actions/users";

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, {
    errors: {},
  });

  return (
    <main>
      <h1>Register</h1>

      <form action={formAction} noValidate>
        <div>
          <label htmlFor="username">Username: </label>
          <input
            id="username"
            name="username"
            type="text"
            defaultValue={state.values?.username ?? ""}
          />
          {state.errors.username && (
            <p style={{ color: "red" }}>{state.errors.username}</p>
          )}
        </div>

        <div>
          <label htmlFor="name">Name: </label>
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={state.values?.name ?? ""}
          />
          {state.errors.name && (
            <p style={{ color: "red" }}>{state.errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="password">Password: </label>
          <input
            id="password"
            name="password"
            type="password"
          />
          {state.errors.password && (
            <p style={{ color: "red" }}>{state.errors.password}</p>
          )}
        </div>

        <div>
          <label htmlFor="passwordConfirm">Confirm password: </label>
          <input
            id="passwordConfirm"
            name="passwordConfirm"
            type="password"
          />
          {state.errors.passwordConfirm && (
            <p style={{ color: "red" }}>
              {state.errors.passwordConfirm}
            </p>
          )}
        </div>

        <button type="submit">Register</button>
      </form>
    </main>
  );
}
