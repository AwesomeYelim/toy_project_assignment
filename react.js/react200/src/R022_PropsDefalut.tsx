import React, { Component } from "react";

interface R022Props {
  ReactString: string;
  ReactNumber: number;
}

class R022_PropsDefalut extends Component<R022Props> {
  static defaultProps = {
    ReactString: "리액트",
    ReactNumber: 400,
  };

  render() {
    let { ReactString, ReactNumber } = this.props;
    return (
      <div style={{ padding: "0px" }}>
        {ReactString}
        {ReactNumber}
      </div>
    );
  }
}

export default R022_PropsDefalut;
