import React, { Component } from "react";

interface R026State {
  StateString: string;
}

class R026_ForceUpdate extends Component<{}, R026State> {
  // 의도된 예제: state 를 직접 바꾸는 코드라 readonly 가 아닌 타입으로 둔다
  declare state: R026State;

  constructor(props: {}) {
    super(props);
    this.state = {
      StateString: "react",
    };
  }

  // 인자를 쓰지 않지만 원래 호출부가 두 개를 넘긴다
  StateChange = (_flag?: string, _e?: React.MouseEvent<HTMLButtonElement>) => {
    // eslint-disable-next-line react/no-direct-mutation-state
    this.state.StateString = "리액트";
    this.forceUpdate();
  };

  render() {
    return (
      <div style={{ padding: "0px" }}>
        <button onClick={(e) => this.StateChange("direct", e)}>
          state 직접 변경
        </button><br/>
        [state로 변경하기] StateString : {this.state.StateString}
      </div>
    );
  }
}

export default R026_ForceUpdate;
