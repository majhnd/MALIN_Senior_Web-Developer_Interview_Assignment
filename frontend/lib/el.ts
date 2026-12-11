// name, name-2, name-3... css and motion.json depend on these
export const el = (base: string, n: number) => (n <= 1 ? base : `${base}-${n}`);
