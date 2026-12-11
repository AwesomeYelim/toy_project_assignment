import React, { Component } from "react";
import cookie from "react-cookies";

class R087_cookieRemove extends Component {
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
      // 원래 remove 의 세 번째 인자로 들어가 무시되던 1000 은 뺐다
      cookie.remove("userid", { path: "/" });
    });
    setTimeout(function () {
      // 원래 alert 의 두 번째 인자로 들어가 무시되던 2000 은 뺐다
      alert(cookie.load("userid"));
    });
  }

  render() {
    return (
      <>
        <h3>react-cookies Remove</h3>
      </>
    );
  }
}

export default R087_cookieRemove;
