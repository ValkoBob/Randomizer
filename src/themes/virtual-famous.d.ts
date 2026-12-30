declare module 'virtual:famous-themes' {
  export type FamousFiles = {
    logo?: string;
    photo?: string;
    card?: string;
    credits: { author: string; license: string; source: string }[];
  };
  /** Theme id → pictures. Always empty in a published build. */
  const files: Record<string, FamousFiles>;
  export default files;
}
