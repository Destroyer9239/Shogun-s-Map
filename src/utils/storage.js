/** Local storage with a per-key memory fallback for blocked or full storage. */
export function createStorage(getStorage = () => window.localStorage) {
  const memory = new Map();
  let available = true;

  return {
    get available() {
      return available;
    },
    read(key) {
      if (available) {
        try {
          const value = getStorage().getItem(key);
          if (value === null) memory.delete(key);
          else memory.set(key, value);
          return value;
        } catch {
          available = false;
        }
      }
      return memory.get(key) ?? null;
    },
    write(key, value) {
      memory.set(key, value);
      if (available) {
        try {
          getStorage().setItem(key, value);
        } catch {
          available = false;
        }
      }
    },
  };
}
