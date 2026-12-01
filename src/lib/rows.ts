/** A photo's share of a row. With widths in this proportion, every photo in the row has the same height. */
export const shareOf = (ratio: string) => (ratio === "2 / 3" ? 2 / 3 : 3 / 2);
export const rowShare = (ratio: string) => ({ "--share": shareOf(ratio) }) as React.CSSProperties;
export const rowItem = "min-w-0 md:flex-[var(--share)_1_0%]";
