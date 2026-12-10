export interface FacebookEmbedProps {
  url: string;
  onLoadEnd: () => void;
}

declare global {
  interface Window {
    FB?: {
      XFBML?: {
        parse: (element?: HTMLElement) => void;
      };
    };
  }
}
