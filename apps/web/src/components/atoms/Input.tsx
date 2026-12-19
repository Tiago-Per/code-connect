import type { InputHTMLAttributes } from 'react'

export default function Input({
  className = '',
  ...rest
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full rounded-sm bg-field px-4 py-2 text-sm text-field-text placeholder:text-field-text focus-visible:outline-2 focus-visible:outline-brand ${className}`}
      {...rest}
    />
  )
}
