import cartReducer, { itemAdded, itemDeleted, clearCart, type CartItem } from './store';

const item: CartItem = {
  id: 1,
  title: 'Canvas backpack',
  price: 42.5,
  description: 'A practical backpack',
  category: 'accessories',
  image: '/backpack.png',
  quantity: 1,
};

describe('cartSlice', () => {
  it('should return initial state', () => {
    const state = cartReducer(undefined, { type: 'unknown' });

    expect(state).toEqual({
      items: [],
      totalItemsCount: 0,
      totalPrice: 0,
    });
  });

  it('should add item to cart', () => {
    const state = cartReducer(undefined, itemAdded(item));

    expect(state.items).toHaveLength(1);
    expect(state.totalItemsCount).toEqual(1);
    expect(state.totalPrice).toEqual(42.5);
  });

  it('should delete item from the cart', () => {
    const initState = {
      items: [item],
      totalItemsCount: 1,
      totalPrice: 42.5,
    };
    const state = cartReducer(initState, itemDeleted(item.id));

    expect(state.items).toHaveLength(0);
    expect(state.totalItemsCount).toEqual(0);
    expect(state.totalPrice).toEqual(0);
  });

  it('should increase quantity if item already exists', () => {
    const initialState = cartReducer(undefined, itemAdded(item));

    const state = cartReducer(initialState, itemAdded(item));

    expect(state.items).toHaveLength(1);
    expect(state.items[0]?.quantity).toBe(2);
    expect(state.totalItemsCount).toBe(2);
    expect(state.totalPrice).toBe(85);
  });

  it('should clear cart', () => {
    const initState = {
      items: [item],
      totalItemsCount: 1,
      totalPrice: 42.5,
    };
    const state = cartReducer(initState, clearCart());

    expect(state.items).toHaveLength(0);
    expect(state.totalItemsCount).toEqual(0);
    expect(state.totalPrice).toEqual(0);
  });
});
