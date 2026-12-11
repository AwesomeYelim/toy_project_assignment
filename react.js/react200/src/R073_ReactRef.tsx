import React, { Component } from "react";

class R073_ReactRef extends Component {
InputRef: React.RefObject<HTMLInputElement>;

constructor(props: {}){
  super(props);
  this.InputRef = React.createRef<HTMLInputElement>();
}

// 렌더된 input 옆 버튼에서만 불린다
RefFocus = (e: React.MouseEvent<HTMLInputElement>) => {
  this.InputRef.current!.focus();
}

JavascriptFocus(){
  document.getElementById('id')!.focus();
}

  render() {
    return (
      <>
        <input id="id" type="text" ref={this.InputRef} />
        <input type="button" value="Ref Focus" onClick={this.RefFocus} />
        <input type="button" value="Javascript Focus" onClick={this.JavascriptFocus}/>
      </>
    );
  }
}

export default R073_ReactRef;
