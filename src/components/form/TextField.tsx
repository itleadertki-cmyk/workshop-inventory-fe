import type { InputHTMLAttributes } from 'react';

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
}

export function TextField({ label, hint, id, ...props }: TextFieldProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/ /g, '-');
  return (
    <label className="grid gap-1" htmlFor={inputId}>
      <span className="label">{label}</span>
      <input id={inputId} className="input" {...props} />
      {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
    </label>
  );
}
