import { applyMiddleware, legacy_createStore } from "redux";
import todoReducer from './reducer';
import {thunk} from 'redux-thunk'; // Import thunk correctly as a default export

const store = legacy_createStore(
    todoReducer, 
    applyMiddleware(thunk) // use applyMiddleware for using thunk
);

export default store;
