// true for things like 'abc', '' and undefined
export const isNotNumber = (argument: unknown): boolean => {
  return argument === null || argument === '' || isNaN(Number(argument));
};
