export interface ReelModalProps {
  url: string;
  title: string;
  html?: string;
  isLoading: boolean;
  onLoadEnd: () => void;
  onClose: () => void;
}
