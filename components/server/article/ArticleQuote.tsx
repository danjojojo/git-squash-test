import Image from "next/image";
import type { ArticleQuoteProps } from "@/types/article/article-quote.types";

export function ArticleQuote({ data }: ArticleQuoteProps) {
  if (!data) return null;

  const { quote, quoteText, source } = data;
  return (
    <section className="bg-light-blue relative m-4 lg:mx-0 lg:my-6">
      <div className="flex flex-col gap-8 px-4 py-10 lg:flex-row lg:p-10">
        <Image
          src="/blue_quote.svg"
          alt="Quote"
          width={48}
          height={48}
          className="h-fit"
        />
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            {quote && (
              <h1 className="lg:desktop-heading-xxs mobile-heading-xs text-ayala-blue">
                {quote}
              </h1>
            )}
            {quoteText && (
              <p className="universal-body-l text-charcoal-gray max-w-[580px]">
                {quoteText}
              </p>
            )}
          </div>
          <div className="flex flex-row items-center gap-4">
            <div className="border-ayala-blue w-8 border" />
            {source && (
              <p className="lg:desktop-label-s mobile-label-s text-ayala-blue">
                {source}
              </p>
            )}
          </div>
        </div>
      </div>
      <Image
        src="/blue_quote.svg"
        alt="Quote"
        width={295}
        height={262}
        className="absolute right-0 bottom-0 z-1 h-[100px] w-auto rotate-180 opacity-5 md:h-[150px] xl:h-[262px]"
      />
    </section>
  );
}
