import React, { Component } from "react";

interface R017Props {
  props_val: string;
}

class R017_Props extends Component<R017Props> {
  
  render() {
    let props_value = this.props.props_val;
    props_value += ' from App.js'
    return (
      <div>{props_value}</div>
    )
  }
}

export default R017_Props;
