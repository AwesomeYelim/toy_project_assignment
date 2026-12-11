import React, { Component } from "react";

class R074_ReactCurrying extends Component {
  plusNumOrString(c: number | string, d: number) {
    // number 면 덧셈, string 이면 이어붙이기(JS + 그대로). TS 는 유니온의 + 를 막아 string 으로 알려 준다
    return (c as string) + d;
  }

  PlusFunc1(a: number | string) {
    return function (this: R074_ReactCurrying, b: number) {
      return this.plusNumOrString(a, b);
    }.bind(this);
  }

  // PlusFunc2 = (a) => (b) => this.plusNumOrString(a, b);

  PlusFunc(a: number | string) {
    return this.PlusFunc1(a)(200);
    // return this.PlusFunc2(a)(200);
  }

  render() {
    return (
      <>
        <input
          type="button"
          value="NumberPlus"
          onClick={(e) => alert(this.PlusFunc(100))}
        />
        <input
          type="button"
          value="StringPlus"
          onClick={(e) => alert(this.PlusFunc("react"))}
        />
      </>
    );
  }
}

export default R074_ReactCurrying;
