"use client"

import { useActionState } from "react"
import { registerUser, type RegisterFormState } from "@/app/actions/users"
import { buttonStyle } from "@/app/components/buttonStyle"
import FormInput from "@/app/components/FormInput"

const initialState: RegisterFormState = { errors: {} }

const RegisterPage = () => {
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Register</h1>
      <form action={formAction}>
        <FormInput
          label="Username"
          name="username"
          defaultValue={state.values?.username}
          error={state.errors.username}
        />
        <FormInput
          label="Name"
          name="name"
          defaultValue={state.values?.name}
          error={state.errors.name}
        />
        <FormInput
          label="Password"
          name="password"
          type="password"
          error={state.errors.password}
        />
        <FormInput
          label="Confirm Password"
          name="passwordConfirm"
          type="password"
          error={state.errors.passwordConfirm}
        />
        <button
          type="submit"
          data-testid="register-button"
          className={buttonStyle}
        >
          Register
        </button>
      </form>
    </div>
  )
}

export default RegisterPage
