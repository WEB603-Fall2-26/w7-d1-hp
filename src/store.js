import { createStore, combineReducers } from 'redux';

// Simple reducers for three animations. Components compute next frame and
// dispatch SET actions to update the store.
function a1(state = { x: 100, y: 100 }, action) {
  switch (action.type) {
    case 'SET_A1':
      return { ...state, x: action.x, y: action.y };
    default:
      return state;
  }
}

function a2(state = { activeIndex: 0 }, action) {
  switch (action.type) {
    case 'SET_A2':
      return { ...state, activeIndex: action.activeIndex };
    default:
      return state;
  }
}

function a3(state = { bars: [20, 40, 60, 80, 40] }, action) {
  switch (action.type) {
    case 'SET_A3':
      return { ...state, bars: action.bars };
    default:
      return state;
  }
}

const reducer = combineReducers({ a1, a2, a3 });

const store = createStore(
  reducer,
  // enable Redux devtools if available
  typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION__ ? window.__REDUX_DEVTOOLS_EXTENSION__() : undefined
);

export default store;
