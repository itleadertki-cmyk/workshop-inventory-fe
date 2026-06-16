import type { SelectHTMLAttributes } from 'react';

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: readonly string[];
}

export function SelectField({ label, options, id, ...props }: SelectFieldProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/ /g, '-');
  return (
    <label className="grid gap-1" htmlFor={inputId}>
      <span className="label">{label}</span>
      <select id={inputId} className="input" {...props}>
        {options.map((option) => (
          <option key={option} value={option}>{option || 'All'}</option>
        ))}
      </select>
    </label>
  );
}
