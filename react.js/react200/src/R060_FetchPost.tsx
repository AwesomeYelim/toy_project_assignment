import React, { Component } from "react";

class R060_FetchPost extends Component {
  componentDidMount = async () => {
    // 원래 코드 그대로 보낸다: header(오타)는 fetch 가 무시하고, 객체 body 는 fetch 가
    // 문자열 "[object Object]" 로 바꿔 보내던 것이라 같은 값을 String() 으로 만든다
    const init: RequestInit & { header: Record<string, string> } = {
      method: "POST",
      header : {
        'Content-Type': 'application/json',
      },
      body: String({ a:"react", b:200 }),
    };
    const response = await fetch("http://date.jsontest.com/", init);
    const body: { date: string } = await response.json();
    alert(body.date);
  };

  render() {
    return <h1>fetch post</h1>;
  }
}

export default R060_FetchPost;
