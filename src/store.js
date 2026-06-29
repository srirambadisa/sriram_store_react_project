import { configureStore, createSlice } from '@reduxjs/toolkit';
import { productsByCategory } from './data/catalog';

const loadJson = (key, fallback) => {
  try {
    const savedValue = localStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : fallback;
  } catch {
    return fallback;
  }
};

const productSlice = createSlice({
  name: 'products',
  initialState: productsByCategory,
  reducers: {},
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: loadJson('ramstore-cart', []),
  reducers: {
    AddToCart: (state, action) => {
      const product = action.payload;
      const item = state.find((cartItem) => cartItem.id === product.id);
      if (item) {
        item.quantity += 1;
        return;
      }
      state.push({ ...product, quantity: 1 });
    },
    IncCart: (state, action) => {
      const item = state.find((cartItem) => cartItem.id === action.payload.id);
      if (item) {
        item.quantity += 1;
      }
    },
    DecCart: (state, action) => {
      const item = state.find((cartItem) => cartItem.id === action.payload.id);
      if (!item) return;
      item.quantity -= 1;
      if (item.quantity <= 0) {
        return state.filter((cartItem) => cartItem.id !== action.payload.id);
      }
    },
    RemoveFromCart: (state, action) =>
      state.filter((cartItem) => cartItem.id !== action.payload.id),
    ClearCart: () => [],
  },
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: loadJson('ramstore-orders', []),
  reducers: {
    OrderDetails: (state, action) => {
      state.unshift(action.payload);
    },
  },
});

const userSlice = createSlice({
  name: 'users',
  initialState: {
    users: loadJson('ramstore-users', []),
    isAuthenticated: Boolean(loadJson('ramstore-current-user', null)),
    currentUser: loadJson('ramstore-current-user', null),
    loginError: '',
    registerError: '',
  },
  reducers: {
    registerUser: (state, action) => {
      const username = action.payload.username.trim();
      const exists = state.users.some((user) => user.username === username);
      if (exists) {
        state.registerError = 'An account with this username already exists.';
        return;
      }
      state.users.push({ ...action.payload, username });
      state.registerError = '';
    },
    clearRegisterError: (state) => {
      state.registerError = '';
    },
    logInUser: (state, action) => {
      const foundUser = state.users.find(
        (user) =>
          user.username === action.payload.username.trim() &&
          user.password === action.payload.password
      );
      if (!foundUser) {
        state.isAuthenticated = false;
        state.currentUser = null;
        state.loginError = 'Invalid username or password.';
        return;
      }
      state.isAuthenticated = true;
      state.currentUser = foundUser;
      state.loginError = '';
    },
    clearLoginError: (state) => {
      state.loginError = '';
    },
    logOutUser: (state) => {
      state.isAuthenticated = false;
      state.currentUser = null;
      state.loginError = '';
    },
  },
});

export const { AddToCart, IncCart, DecCart, RemoveFromCart, ClearCart } = cartSlice.actions;
export const { OrderDetails } = orderSlice.actions;
export const {
  registerUser,
  clearRegisterError,
  logInUser,
  clearLoginError,
  logOutUser,
} = userSlice.actions;

const store = configureStore({
  reducer: {
    products: productSlice.reducer,
    cart: cartSlice.reducer,
    orders: orderSlice.reducer,
    users: userSlice.reducer,
  },
});

store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem('ramstore-cart', JSON.stringify(state.cart));
  localStorage.setItem('ramstore-orders', JSON.stringify(state.orders));
  localStorage.setItem('ramstore-users', JSON.stringify(state.users.users));

  if (state.users.currentUser) {
    localStorage.setItem('ramstore-current-user', JSON.stringify(state.users.currentUser));
  } else {
    localStorage.removeItem('ramstore-current-user');
  }
});

export default store;
