// Small local SVGs keep the React Bits micro-interactions on the existing icon stack.
export type MicroGlyph = "terminal" | "file" | "search" | "edit" | "check" | "retry" | "star" | "heart" | "bolt";

const paths: Record<MicroGlyph, string> = {
  terminal: "m5 5 7 7-7 7m8 0h6",
  file: "M14 2H6v20h12V6l-4-4Zm0 0v5h5M9 12h6m-6 4h6",
  search: "M21 21l-5-5M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15Z",
  edit: "m15 4 5 5M4 20l5-1L21 7l-4-4L5 15l-1 5Z",
  check: "m5 12 4 4L19 6",
  retry: "M20 7v5h-5m5 0a8 8 0 1 0-2 6",
  star: "m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z",
  heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
  bolt: "m13 2-9 12h7l-1 8 10-12h-7l1-8Z",
};

export default function MicroIcon({ name, size = 20, strokeWidth = 2, fill = "none" }: { name: MicroGlyph; size?: number; strokeWidth?: number; fill?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
