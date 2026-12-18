"use client"

import { useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createBlog, type BlogFormState } from "@/app/actions/blogs"
import { buttonStyle } from "@/app/components/buttonStyle"
import FormInput from "@/app/components/FormInput"
import { useNotification } from "@/app/components/NotificationContext"

const initialState: BlogFormState = { errors: {} }

const NewBlogPage = () => {
  const [state, formAction] = useActionState(createBlog, initialState)
  const { showNotification } = useNotification()
  const router = useRouter()

  useEffect(() => {
    if (state.success) {
      showNotification("New blog was added")
      router.push("/blogs")
    }
  }, [state, showNotification, router])

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Add a new blog</h1>
      {state.errors.form && (
        <p className="mb-4 text-red-600">{state.errors.form}</p>
      )}
      <form action={formAction}>
        <FormInput
          label="Title"
          name="title"
          defaultValue={state.values?.title}
          error={state.errors.title}
        />
        <FormInput
          label="Author"
          name="author"
          defaultValue={state.values?.author}
          error={state.errors.author}
        />
        <FormInput
          label="URL"
          name="url"
          defaultValue={state.values?.url}
          error={state.errors.url}
        />
        <button
          type="submit"
          data-testid="create-blog-button"
          className={buttonStyle}
        >
          Create
        </button>
      </form>
    </div>
  )
}

export default NewBlogPage
