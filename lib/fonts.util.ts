import localFont from 'next/font/local';

export const aptosLight = localFont({
  src: '../public/fonts/Aptos-Light.woff',
  variable: '--font-aptos-light',
  weight: '300',
  display: 'swap',
});

export const aptos = localFont({
  src: '../public/fonts/Aptos.woff',
  variable: '--font-aptos',
  weight: '400',
  display: 'swap',
});

export const aptosSemiBold = localFont({
  src: '../public/fonts/Aptos-SemiBold.woff',
  variable: '--font-aptos-semibold',
  weight: '600',
  display: 'swap',
});

export const aptosMono = localFont({
  src: '../public/fonts/Aptos-Mono.woff',
  variable: '--font-aptos-mono',
  weight: '400',
  display: 'swap',
});
