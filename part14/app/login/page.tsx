"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { signIn } from "next-auth/react"
import { buttonStyle } from "@/app/components/buttonStyle"
import FormInput from "@/app/components/FormInput"
import { useNotification } from "@/app/components/NotificationContext"

const LoginPage = () => {
  const [error, setError] = useState("")
  const { showNotification } = useNotification()
  const router = useRouter()

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)

    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    })

    if (result?.error) {
      setError("Wrong username or password")
      return
    }

    showNotification("You are now logged in")
    router.push("/")
    router.refresh()
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Login</h1>
      {error && (
        <p data-testid="error-message" className="mb-4 text-red-600">
          {error}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <FormInput label="Username" name="username" />
        <FormInput label="Password" name="password" type="password" />
        <button type="submit" data-testid="login-button" className={buttonStyle}>
          Login
        </button>
      </form>
    </div>
  )
}

export default LoginPage
