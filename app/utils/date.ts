const months = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export function dateToExtensive(date: string) {
  const spl = date.split("-");
  const month = months[parseInt(spl[1] as string) - 1];
  const prevMonth = month?.substring(0, 3);
  return `${spl[2]} ${prevMonth}, ${spl[0]}`;
}
