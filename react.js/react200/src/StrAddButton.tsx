import React, { Component } from "react";
import { connect } from "react-redux";
import { Dispatch } from "redux";
import { add, AddAction } from "./actions";

interface OwnProps {
  AppProp?: string;
}

type StrAddButtonProps = OwnProps & ReturnType<typeof mapDispatchToProps>;

class StrAddButton extends Component<StrAddButtonProps> {
  render() {
    // return <input value="Add200" type="button" onClick={this.addString} />;
    return (
      <input value="Add200" type="button" onClick={this.props.addString} />
    );
  }

  // addString = () => {
  //   this.props.store.dispatch(add());
  // };
}
let mapDispatchToProps = (dispatch: Dispatch<AddAction>, props: OwnProps) => {
  console.log("Props from App.js: " + props.AppProp);
  return {
    addString: () => dispatch(add()),
  };
};

// 클래스 이름에 다시 대입할 수 없어 연결된 컴포넌트를 바로 내보낸다(내보내는 값은 같다)
export default connect(null, mapDispatchToProps)(StrAddButton);
