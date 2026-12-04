"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import { useId, useState, ReactNode } from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { cn } from "@/lib/utils";

export interface DropdownFilterOption {
  value: string;
  label: string;
}

export interface DropdownFilterProps {
  /** The label displayed above the dropdown */
  label: ReactNode;
  /** Array of options for the dropdown */
  options: DropdownFilterOption[];
  /** Currently selected value */
  value?: string;
  /** Default value when uncontrolled */
  defaultValue?: string;
  /** Change handler */
  onChange?: (value: string) => void;
  /** Placeholder text when no option is selected */
  placeholder?: string;
  /** Optional CSS class name */
  className?: string;
  /** Optional container class name */
  containerClassName?: string;
  /** Whether to display the label */
  showLabel?: boolean;
  /** Optional name for form integration */
  name?: string;
  /** Optional ID for accessibility */
  id?: string;
  /** Optional description or error message below the field */
  helperText?: ReactNode;
  /** Whether the field is in error state */
  error?: boolean;
  /** Disabled state */
  disabled?: boolean;
}

export function DropdownFilter({
  label,
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "Select",
  className,
  containerClassName,
  showLabel = true,
  name,
  id: providedId,
  helperText,
  error,
  disabled,
}: DropdownFilterProps) {
  const generatedId = useId();
  const id = providedId || generatedId;
  const [open, setOpen] = useState(false);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? (value ?? "") : undefined;

  const displayValue =
    options.find((opt) => opt.value === currentValue)?.label ?? placeholder;

  return (
    <div className={cn(containerClassName, "flex flex-col gap-2")}>
      {showLabel && (
        <label
          htmlFor={id}
          className="universal-body-l text-deep-blue font-medium"
        >
          {label}
        </label>
      )}

      <SelectPrimitive.Root
        value={isControlled ? (value ?? "") : undefined}
        defaultValue={!isControlled ? (defaultValue ?? "") : undefined}
        onValueChange={(val) => onChange?.(val ?? "")}
        open={open}
        onOpenChange={setOpen}
        disabled={disabled}
        name={name}
      >
        {/* Trigger */}
        <SelectPrimitive.Trigger
          id={id}
          aria-invalid={error}
          aria-describedby={helperText ? `${id}-helper` : undefined}
          className={cn(
            "border-light-gray bg-ac-white flex cursor-pointer items-center justify-between border px-[17px] py-[13px] transition-colors outline-none",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "hover:border-neutral-gray",
            error
              ? "!border-dark-orange focus:!border-dark-orange"
              : "focus:border-deep-blue",
            className || "w-full lg:w-[182px]"
          )}
        >
          <span
            className={cn(
              "universal-body-m",
              currentValue ? "text-deep-blue" : "text-dark-gray"
            )}
          >
            {displayValue}
          </span>
          <CaretDownIcon
            className={cn(
              "text-ayala-blue pointer-events-none size-6 flex-shrink-0 transition-transform",
              open ? "rotate-180" : ""
            )}
            strokeWidth={1.5}
          />
        </SelectPrimitive.Trigger>

        {/* Popup */}
        <SelectPrimitive.Portal>
          <SelectPrimitive.Positioner
            side="bottom"
            sideOffset={4}
            align="start"
            alignItemWithTrigger={false}
            className="isolate z-50"
          >
            <SelectPrimitive.Popup className="border-light-gray bg-ac-white w-(--anchor-width) min-w-[182px] overflow-y-auto border shadow-md outline-none">
              <SelectPrimitive.List>
                {/* Placeholder / clear option */}
                <SelectPrimitive.Item
                  value=""
                  className="border-light-gray universal-body-m text-dark-gray cursor-pointer border-b px-4 py-3 outline-none hover:bg-gray-50 data-highlighted:bg-gray-50"
                >
                  <SelectPrimitive.ItemText>
                    {placeholder}
                  </SelectPrimitive.ItemText>
                </SelectPrimitive.Item>

                {options.map((option) => (
                  <SelectPrimitive.Item
                    key={option.value}
                    value={option.value}
                    className="border-light-gray focus:border-deep-blue universal-body-m text-deep-blue cursor-pointer border-b px-4 py-3 outline-none last:border-b-0 hover:bg-gray-50 focus:border data-highlighted:bg-gray-50"
                  >
                    <SelectPrimitive.ItemText>
                      {option.label}
                    </SelectPrimitive.ItemText>
                  </SelectPrimitive.Item>
                ))}
              </SelectPrimitive.List>
            </SelectPrimitive.Popup>
          </SelectPrimitive.Positioner>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>

      {helperText && (
        <div
          id={`${id}-helper`}
          className={cn(
            "universal-body-s mt-1",
            error ? "text-dark-orange" : "text-dark-gray"
          )}
        >
          {helperText}
        </div>
      )}
    </div>
  );
}

DropdownFilter.displayName = "DropdownFilter";
