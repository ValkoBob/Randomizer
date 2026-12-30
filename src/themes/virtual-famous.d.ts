declare module 'virtual:famous-themes' {
  export type FamousFiles = {
    logo?: string;
    photo?: string;
    card?: string;
    credits: { author: string; license: string; licenseUrl: string; source: string }[];
  };
  /** Theme id → pictures from the famous-themes folder. */
  const files: Record<string, FamousFiles>;
  export default files;
}
