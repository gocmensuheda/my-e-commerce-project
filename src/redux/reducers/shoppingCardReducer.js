import { SET_CARD, SET_PAYMENT, SET_ADDRESS } from "../actions/shoppingCardActions";

const initialState = {
  card: [],
  payment: {},
  address: {},
};

export const shoppingCardReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_CARD:
      return { ...state, card: action.payload };
    case SET_PAYMENT:
      return { ...state, payment: action.payload };
    case SET_ADDRESS:
      return { ...state, address: action.payload };
    default:
      return state;
  }
};