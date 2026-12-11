import React, { Component } from "react";

interface R024Props {
  reactString: string;
}

interface R024State {
  StateString: string;
  StateNumber: number;
}

class R024_ReactState extends Component<R024Props, R024State> {
  constructor(props: R024Props) {
    super(props);
    this.state = {
      StateString: this.props.reactString,
      StateNumber: 200,
    };
  }
  render() {
    return (
      <div style={{ padding: "0px" }}>
        {this.state.StateString}
        {this.state.StateNumber}
      </div>
    );
  }
}

export default R024_ReactState;
