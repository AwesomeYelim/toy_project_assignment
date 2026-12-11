import React from "react";
import Children from "./contextChildren3";

export interface ContextContent {
  name?: string;
  setStateFunc: (value: string) => void;
}

const { Provider, Consumer } = React.createContext<ContextContent | undefined>(
  undefined
);
export { Consumer };

interface R077State {
  name?: string;
}

class R077_ContextApi extends React.Component<{}, R077State> {
  constructor(props: {}) {
    super(props);
    this.setStateFunc = this.setStateFunc.bind(this);
  }

  setStateFunc(value: string) {
    this.setState({ name: value });
  }

  render() {
    const content = {
      ...this.state,
      setStateFunc: this.setStateFunc,
    };

    return (
      <Provider value={content}>
        <Children />
      </Provider>
    );
  }
}

export default R077_ContextApi;
