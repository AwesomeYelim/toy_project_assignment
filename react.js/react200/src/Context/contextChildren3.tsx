import React from "react";
import { Consumer } from "./R077_ContextApi";

class contextChildren3 extends React.Component {
  render() {
    return (
      <Consumer>
        {(contextValue) => (
          // R077_ContextApi 의 Provider 안에서만 렌더된다
          <button onClick={(e) => contextValue!.setStateFunc("react200")}>
            {contextValue!.name}_button
          </button>
        )}
      </Consumer>
    );
  }
}

export default contextChildren3;
