type Props = {
  label: string
  name: string
  type?: string
  defaultValue?: string
  error?: string
}

const FormInput = ({ label, name, type = "text", defaultValue, error }: Props) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="mb-1 block font-semibold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        className="w-full rounded border border-gray-300 p-2"
      />
      {error && (
        <p data-testid={`${name}-error`} className="mt-1 text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default FormInput
