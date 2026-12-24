export type KeyValueStorage = Pick<Storage, 'getItem' | 'setItem'>;

/** CRUD di atas Web Storage; memenuhi semua port repository demo. */
export function createStorageCollection<T extends {id: string}>(storage: KeyValueStorage, key: string, seed: T[]) {
  const read = (): T[] => {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : [...seed];
  };
  const write = (items: T[]) => storage.setItem(key, JSON.stringify(items));

  return {
    findAll: async () => read(),
    findById: async (id: string) => read().find((item) => item.id === id) ?? null,
    save: async (item: T) => write([...read().filter((other) => other.id !== item.id), item]),
    delete: async (id: string) => write(read().filter((item) => item.id !== id)),
  };
}
