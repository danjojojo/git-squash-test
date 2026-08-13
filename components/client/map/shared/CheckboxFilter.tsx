import { CheckIcon } from "@phosphor-icons/react";
import type { CheckboxFilterProps } from "@/types/shared/filter.types";
import { cn } from "@/lib/utils";

export function CheckboxFilter({
  label,
  checked,
  onChange,
  className,
}: CheckboxFilterProps) {
  return (
    <label
      className={cn(
        className,
        "flex cursor-pointer flex-row items-center gap-4"
      )}
    >
      <div className="relative flex items-center justify-center">
        <input
          checked={checked}
          onChange={onChange}
          type="checkbox"
          className="peer absolute h-4 w-4 cursor-pointer opacity-0"
        />
        <div className="border-light-gray peer-checked:border-ac-orange peer-checked:bg-ac-orange pointer-events-none min-h-4 min-w-4 rounded-[2px] border bg-white transition-colors" />
        <CheckIcon
          weight="bold"
          size={14}
          className="pointer-events-none absolute hidden text-white peer-checked:block"
        />
      </div>
      <span className="universal-body-m text-charcoal-gray !m-0">{label}</span>
    </label>
  );
}
