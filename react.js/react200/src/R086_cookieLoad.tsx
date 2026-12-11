import React, { Component } from "react";
import cookie from "react-cookies";

class R086_cookieLoad extends Component {
  componentDidMount() {
    const expires = new Date();
    expires.setMinutes(expires.getMinutes() + 60);
    cookie.save("userid", "react200", {
      path: "/",
      expires,
      // secure: true,
      // httpOnly: true,
    });
    setTimeout(function () {
      // 원래 alert 의 두 번째 인자로 들어가 무시되던 1000 은 뺐다
      alert(cookie.load("userid"));
    });
  }

  render() {
    return (
      <>
        <h3>react-cookies Load</h3>
      </>
    );
  }
}

export default R086_cookieLoad;
