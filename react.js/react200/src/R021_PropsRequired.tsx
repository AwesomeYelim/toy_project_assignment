import React, { Component } from "react";

interface R021Props {
  ReactString?: string;
  ReactNumber?: number;
}

class R021_PropsRequired extends Component<R021Props> {
  // propTypes 오타(propstypes) 그대로라 React 는 검사하지 않는다.
  // 원래 값 datatype.isRequired 는 prop-types 에 없는 속성이라 undefined 였다
  static propstypes = {
    ReactString: undefined,
  };

  render() {
    let { ReactString, ReactNumber } = this.props;
    return (
      <div style={{ padding: "0px" }}>
        {ReactString}
        {ReactNumber}
      </div>
    );
  }
}

export default R021_PropsRequired;
