import React, { Component } from "react";

interface R013State {
  arrowFuc: string;
  num: number;
}

class R013_ArrowFunction extends Component<{}, R013State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      arrowFuc: "React200",
      num: 3,
    };
  }

  componentDidMount() {
    Function1(1);
    this.Function2(1, 1);
    this.Function3(1, 3);
    this.Function4();
    this.Function5(0, 2, 3);

    function Function1(num1: number) {
      return console.log(`${num1}. Es5 Function`);
    }
  }

  Function2 = (num1: number, num2: number) => {
    let num3 = num1 + num2;
    console.log(`${num3}. Arrow Function : ${this.state.arrowFuc}`);
  };

  // 인자를 쓰지 않지만 원래 호출부가 두 개를 넘긴다
  Function3(_num1?: number, _num2?: number) {
    var this_bind = this;
    // 의도된 예제: 바인딩하지 않은 콜백이라 실제 this 는 컴포넌트가 아니고 아래 줄에서 오류가 난다
    setTimeout(function (this: R013_ArrowFunction) {
      console.log(`${this_bind.state.num}. Es5 Callback Function no Bind : `);
      console.log(this.state.arrowFuc);
    }, 100);
  }

  Function4() {
    setTimeout(
      function (this: R013_ArrowFunction) {
        console.log(`4. Es5 Callback Function Bind : ${this.state.arrowFuc}`);
      }.bind(this),
      100
    );
  }

  Function5 = (num1: number, num2: number, num3: number) => {
    const num4 = num1 + num2 + num3;
    setTimeout(() => {
      console.log(`${num4}. Arrow Callback Function : ${this.state.arrowFuc}`);
    }, 100);
  };

  render() {
    return <h2>[THIS IS ArrowFunction]</h2>;
  }
}

export default R013_ArrowFunction;
