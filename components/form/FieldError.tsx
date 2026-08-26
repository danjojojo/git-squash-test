import type { FieldErrorProps } from "@/types/form/error.types";

export function FieldError({ message }: FieldErrorProps) {
  if (!message) return null;
  return (
    <p className="universal-body-s text-dark-orange mt-1" role="alert">
      {message}
    </p>
  );
}
