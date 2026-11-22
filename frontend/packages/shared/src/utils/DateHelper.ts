export const formatToDDMMYYYY = (date: Date): string => {
  if (!date) {
    return '';
  }
  const day: string = date.getDate().toString().padStart(2, '0');
  const month: string = (date.getMonth() + 1).toString().padStart(2, '0');
  const fullYear: string = date.getFullYear().toString();
  return `${day}.${month}.${fullYear}`;
};

export const formatToHHMM = (date: Date): string => {
  if (!date) {
    return '';
  }
  const hours: string = date.getHours().toString().padStart(2, '0');
  const minutes: string = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};
