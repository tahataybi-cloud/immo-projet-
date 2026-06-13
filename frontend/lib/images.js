const FILE_URL = process.env.NEXT_PUBLIC_FILE_URL;

export const imageUrl = (path) => {
  if (!path) return "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=1200&auto=format&fit=crop";
  if (path.startsWith("http")) return path;
  return `${FILE_URL}${path}`;
};
