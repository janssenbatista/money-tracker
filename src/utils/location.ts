export const getLocationTitle = (pathname: string): string => {
  if (pathname.includes('transacoes')) return 'Transações';
  if (pathname.includes('contas')) return 'Contas';
  if (pathname.includes('cartoes')) return 'Cartões';
  if (pathname.includes('categorias')) return 'Categorias';
  if (pathname.includes('configuracoes')) return 'Configurações';
  return 'Início';
};
