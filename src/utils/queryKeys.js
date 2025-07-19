export const QUERY_KEYS = {
  USERS: 'users',
  USER: 'user',
  PRODUCTS: 'products',
  PRODUCT: 'product',
  AUTH: 'auth',
};

// Query key factories
export const queryKeys = {
  users: {
    all: [QUERY_KEYS.USERS],
    lists: () => [...queryKeys.users.all, 'list'],
    list: (filters) => [...queryKeys.users.lists(), { filters }],
    details: () => [...queryKeys.users.all, 'detail'],
    detail: (id) => [...queryKeys.users.details(), id],
  },
  products: {
    all: [QUERY_KEYS.PRODUCTS],
    lists: () => [...queryKeys.products.all, 'list'],
    list: (filters) => [...queryKeys.products.lists(), { filters }],
    details: () => [...queryKeys.products.all, 'detail'],
    detail: (id) => [...queryKeys.products.details(), id],
  },
};
