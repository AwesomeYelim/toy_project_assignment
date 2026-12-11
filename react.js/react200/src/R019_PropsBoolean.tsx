import React, { Component } from "react";

interface R019Props {
  BooleanTrueFalse: boolean;
}

class R019_PropsBoolean extends Component<R019Props> {
  render() {
    let { BooleanTrueFalse } = this.props;
    return (
      <div style={{padding: '0px'}}>
        {BooleanTrueFalse? '2. ' : '1. '}
        {BooleanTrueFalse.toString()}
      </div>
    )
  }
}


export default R019_PropsBoolean;
