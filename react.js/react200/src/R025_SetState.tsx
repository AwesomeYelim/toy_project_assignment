import React, { Component } from "react";

interface R025State {
  StateString: string;
}

class R025_SetState extends Component<{}, R025State> {
  // 의도된 예제: state 를 직접 바꾸는 코드라 readonly 가 아닌 타입으로 둔다
  declare state: R025State;

  constructor(props: {}) {
    super(props);
    this.state = {
      StateString: "react",
    };
  }

  StateChange = (flag: string, e?: React.MouseEvent<HTMLButtonElement>) => {
    // eslint-disable-next-line react/no-direct-mutation-state
    if (flag === "direct") this.state.StateString = "리액트";
    if (flag === "setstate") this.setState({ StateString: "리액트" });
  };

  render() {
    return (
      <div style={{ padding: "0px" }}>
        <button onClick={(e) => this.StateChange("direct", e)}>
          state 직접 변경
        </button>
        <button onClick={(e) => this.StateChange("setstate", e)}>
          setState로 변경
        </button>
        <br />
        [state로 변경하기] StateString : {this.state.StateString}
      </div>
    );
  }
}

export default R025_SetState;
