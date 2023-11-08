export const validateKey = <T extends object>(str: (keyof T) | string) => str;
