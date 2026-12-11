import React from "react";
import withHocComponent from "./withHocComponent";

interface R075Props {
  name: string;
}

class R075_ReactHoc extends React.Component<R075Props> {
  render() {
    console.log('2. HocComponent render')
    return (
      <h2>props.name : {this.props.name}</h2>
    );
  }
}

export default withHocComponent(R075_ReactHoc, 'R075_ReactHoc');
