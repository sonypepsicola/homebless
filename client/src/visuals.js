export const visuals = {
  1: { bg: '#e8e5dc', garment: 'jacket-cream', w1: '#e2dbc8', w2: '#c6bca2' },
  2: { bg: '#e2dfd6', garment: 'zip', w1: '#54524c', w2: '#37352f' },
  3: { bg: '#e6e3da', garment: 'button', w1: '#403e38', w2: '#2c2a25' },
  4: { bg: '#eae7de', garment: 'tee', w1: '#f2f0e9', w2: '#ddd9cc' },
  5: { bg: '#e4e1d8', garment: 'jeans-ripped', w1: '#b3c0ca', w2: '#8b9aa6' },
  6: { bg: '#e8e5dc', garment: 'jeans-dark', w1: '#4a525b', w2: '#353c44' },
  7: { bg: '#e2dfd6', garment: 'jacket-grey', w1: '#63615a', w2: '#494741' },
  8: { bg: '#e6e3da', garment: 'pants-grey', w1: '#57554f', w2: '#403e38' },
}

export const defaultVisual = { bg: '#e6e3da', garment: 'hoodie', w1: '#54524c', w2: '#37352f' }

export const getVisual = (id) => visuals[id] || defaultVisual

export const formatPrice = (value) => `${Number(value).toLocaleString('ru-RU')} ₽`
