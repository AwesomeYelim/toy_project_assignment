import { ADD } from "../actions";
import { AnyAction, combineReducers } from "redux";

interface DataState {
  str: string;
}

const initState: DataState = {
  str: "react",
};

const data = (state: DataState = initState, action: AnyAction): DataState => {
  switch (action.type) {
    case ADD:
      // 원래 (state, {...}) 쉼표 식으로 뒤의 객체만 반환하던 것과 같다
      return {
        str: state.str + "200",
      };
    default:
      return state;
  }
};

const App = combineReducers({
  data,
});

export default App;
