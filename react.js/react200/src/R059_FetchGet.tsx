import React, { Component } from "react";

class R059_FetchGet extends Component {
  componentDidMount = async () => {
    const response = await fetch("http://date.jsontest.com/");
    const body: { date: string } = await response.json();
    alert(body.date);
  };

  render() {
    return <h1>fetch get</h1>;
  }
}

export default R059_FetchGet;
