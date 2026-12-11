import React, { Component } from "react";
import datatype from "prop-types";

interface R020Props {
  Object_Json: { react: string; twohundred: number };
}

class R020_PropsObjVal extends Component<R020Props> {
  // propTypes 오타(propsTypes) 그대로라 React 는 검사하지 않는다
  static propsTypes = {
    Object_Json: datatype.shape({ 
      react: datatype.string,
      twohundred: datatype.number
    })
  }

  render() {
    let { Object_Json } = this.props;
    return (
      <div style={{padding: '0px'}}>
        {JSON.stringify(Object_Json)}
      </div>
    )
  }
}


export default R020_PropsObjVal;
