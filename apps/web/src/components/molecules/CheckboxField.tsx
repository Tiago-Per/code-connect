import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import Checkbox from '../atoms/Checkbox.tsx'
import Label from '../atoms/Label.tsx'

type CheckboxFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'type'
> & {
  label: string
}

export default function CheckboxField({
  label,
  ...inputProps
}: CheckboxFieldProps) {
  const id = useId()
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} {...inputProps} />
      <Label htmlFor={id} className="cursor-pointer text-base text-muted">
        {label}
      </Label>
    </div>
  )
}
