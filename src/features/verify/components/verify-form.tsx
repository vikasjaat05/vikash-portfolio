import { Search } from "lucide-react";
import { ROUTES } from "@/lib/constants/routes";
import { VERIFY_COPY } from "../data";

interface VerifyFormProps {
  placeholder: string;
  defaultValue?: string;
}

/** Plain GET search form (?lic=...). Works without JavaScript; the page does the lookup. */
export function VerifyForm({ placeholder, defaultValue }: VerifyFormProps) {
  return (
    <form
      action={ROUTES.verify}
      method="GET"
      className="flex w-full flex-col gap-2 rounded-[28px] bg-white p-1.5 shadow-[0_18px_40px_-26px_rgba(0,0,0,0.5),inset_0_0_0_1px_var(--hv2-line)] sm:flex-row sm:items-center sm:rounded-full"
    >
      <label className="sr-only" htmlFor="verify-lic">
        {VERIFY_COPY.form.label}
      </label>
      <input
        id="verify-lic"
        type="text"
        name="lic"
        defaultValue={defaultValue}
        placeholder={placeholder}
        required
        autoComplete="off"
        spellCheck={false}
        className="h-12 min-w-0 flex-1 rounded-full bg-transparent px-5 font-[family-name:var(--hv2-mono)] text-[14px] text-[var(--hv2-ink)] outline-none placeholder:text-[var(--hv2-ink-soft)] focus-visible:ring-2 focus-visible:ring-[var(--hv2-ink)] min-[2200px]:h-14 min-[2200px]:text-[16px]"
      />
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--hv2-lime)] px-6 text-[15px] font-medium text-[var(--hv2-ink)] shadow-[0_10px_24px_-12px_rgba(150,190,20,0.9)] transition-colors hover:bg-[var(--hv2-lime-2)] min-[2200px]:h-14"
      >
        <Search size={16} aria-hidden="true" />
        {VERIFY_COPY.form.submit}
      </button>
    </form>
  );
}
