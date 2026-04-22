export const formatDate = (value: string) =>
  new Intl.DateTimeFormat('uk-UA', {
    dateStyle: 'medium',
  }).format(new Date(value));

export const formatRating = (value: number) => value.toFixed(1);

export const getUniqueYears = (games: number[] = []) =>
  [...new Set(games)].sort((first, second) => second - first);
