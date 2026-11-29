export const toPlainText = (md: string) =>
  md
    .replace(/\*\*(.*?)\*\*/g, "$1")   // bold
    .replace(/\*(.*?)\*/g, "$1")       // italic
    .replace(/`([^`]*)`/g, "$1")       // inline code
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // links
    .replace(/ {2,}\n/g, "\n")         // markdown line breaks
    .trim();