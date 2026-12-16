import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import Input from '../atoms/Input.tsx'
import Label from '../atoms/Label.tsx'

type FormFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  label: string
}

export default function FormField({ label, ...inputProps }: FormFieldProps) {
  const id = useId()
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...inputProps} />
    </div>
  )
}
