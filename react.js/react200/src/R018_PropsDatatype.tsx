import React, { Component, ReactNode } from "react";
import datatype from "prop-types";

interface R018Props {
  String: string;
  Number: number;
  Boolean: boolean;
  Array: unknown[];
  Object: object;
  Function: () => void;
}

class R018_PropsDatatype extends Component<R018Props> {
  static propTypes = {
    String: datatype.number, // 경고메세지 발생 부분
    Number : datatype.number,
    Boolean : datatype.bool,
    Array: datatype.array,
    Object: datatype.object,
    Function: datatype.func,
  }

  render() {
    let { String, Number, Boolean, Array, Object, Function } = this.props;
    return (
      <div style={{padding: '0px'}}>
        <p>StringProps: {String}</p>
        <p>NumberProps: {Number}</p>
        <span>BooleanProps: {Boolean.toString()}</span>
        <p>ArrayProps: {Array.toString()}</p>
        <p>Object JsonProps: {JSON.stringify(Object)}</p>
        {/* 의도된 예제: 함수를 자식으로 넘기면 React 가 경고하고 아무것도 그리지 않는다 */}
        <p>FunctionProps: {Function as unknown as ReactNode}</p>
      </div>
    )
  }
}

export default R018_PropsDatatype;
