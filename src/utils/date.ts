const daysOfWeek = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
const monthsOfYear = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sept', 'Octo', 'Nov', 'Déc'];
const formatDate = (date: Date | string) => {
    date = new Date(date);
  return `${daysOfWeek[date.getDay()]} ${date.getDate()} ${monthsOfYear[date.getMonth()]} ${date.getFullYear()}`
};
export { formatDate };