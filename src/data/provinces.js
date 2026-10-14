import provinces from './provinces.json' with { type: 'json' };

export { provinces };
export const provinceIds = provinces.map((province) => province.id);
export const provincesById = Object.fromEntries(
  provinces.map((province) => [province.id, province]),
);
