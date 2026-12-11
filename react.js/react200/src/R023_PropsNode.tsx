import React, { Component, ReactNode } from "react";

interface R023Props {
  children?: ReactNode;
}

class R023_PropsNode extends Component<R023Props> {
  render() {
    return (
      <div style={{ padding: "0px" }}>
        {this.props.children}
      </div>
    );
  }
}

export default R023_PropsNode;
