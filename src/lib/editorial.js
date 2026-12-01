export const editorialUpdated = '2026-11-19T12:00:00Z';
export const authorPath = '/autores/marcelo-franca/';
export const authorUrl = 'https://melhorlavaeseca.com' + authorPath;
export function displayDate(value) {
  return new Date(value).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', day: 'numeric', month: 'long', year: 'numeric' });
}
