export const convertYouTubeUrlToEmbed = (url: string): string => {
  if (url.includes("/embed/")) {
    return url;
  }

  const videoIdMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/
  );
  if (videoIdMatch) {
    return `https://www.youtube.com/embed/${videoIdMatch[1]}`;
  }

  return url;
};

export function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
} 

export function formatDate(date: string) {
  const dateOnly = date.split('T')[0];
  const [year, month, day] = dateOnly.split('-');
  
  return new Date(parseInt(year), parseInt(month) - 1, parseInt(day)).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
} 