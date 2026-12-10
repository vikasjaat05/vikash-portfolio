import type { ReactNode } from "react";
import clsx from "clsx";

interface FormFieldProps {
  label: string;
  required?: boolean;
  className?: string;
  /** The control (input, textarea, select). Give it the `v2-input` class. */
  children: ReactNode;
}

/** Label + control. The label wraps the control, so clicking the label focuses it. */
export function FormField({ label, required, className, children }: FormFieldProps) {
  return (
    <label className={clsx("v2-field", className)}>
      <span className="v2-field__label">
        {label}
        {required && (
          <span className="v2-field__required" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </span>
      {children}
    </label>
  );
}

interface ChipGroupProps<T extends string> {
  legend: string;
  options: readonly T[];
  value: T | "";
  onChange: (value: T) => void;
  /** dark: selected chip is near-black. lime: selected chip is lime. */
  tone?: "dark" | "lime";
  className?: string;
}

/**
 * Single choice shown as pill buttons (aria-pressed), grouped in a fieldset with a legend.
 * Use inside a client component; it holds no state of its own.
 */
export function ChipGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
  tone = "dark",
  className,
}: ChipGroupProps<T>) {
  return (
    <fieldset className={clsx("v2-field min-w-0", className)}>
      <legend className="v2-field__label">{legend}</legend>
      <div className="v2-chips">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={clsx("v2-chip", tone === "lime" && "v2-chip--lime")}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
