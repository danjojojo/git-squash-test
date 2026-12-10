export interface FileUploadProps {
  label: string;
  required?: boolean;
  error?: string;
  value?: File;
  onChange: (file: File | undefined) => void;
  disabled?: boolean;
}
