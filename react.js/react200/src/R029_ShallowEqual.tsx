// 오류생김
import React, { Component } from "react";
import { shallowEqualArrays } from "shallow-equal";

interface R029State {
  StateString: string;
}

class R029_ShallowEqual extends Component<{}, R029State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      StateString: "react"
    }
    
  }
    shouldComponentUpdate(nextProps: {}, nextState: R029State){
      // 의도된 예제(오류생김): 배열 비교 함수에 state 객체를 넘긴다
      return !shallowEqualArrays(this.state as unknown as unknown[], nextState as unknown as unknown[])
  }

 componentDidMount(){
  const object = {react : '200'};
  const Array1 = ['리액트', object];
  const Array2 = ['리액트', object];
  const Array3 = ['리액트', { react : '200'}];

  console.log('shallowEqualArrays(Array1, Array2) :' + shallowEqualArrays(Array1, Array2));
  console.log('shallowEqualArrays(Array2, Array3) :' + shallowEqualArrays(Array2, Array3));
  this.setState({StateString : 'react'});

 }


  // eslint-disable-next-line react/require-render-return
  // 원래처럼 아무것도 반환하지 않는다(React 18 은 undefined 를 허용)
  render(): undefined {
    console.log("render() 실행");
  }
}

export default R029_ShallowEqual;
