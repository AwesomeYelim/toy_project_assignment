import React, { Component } from "react";

class R063_CallbackFunc extends Component {
  componentDidMount() {
    this.logPrint(1, function(this: R063_CallbackFunc, return1: number){
      console.log("return1: " + return1);
      this.logPrint(return1, function(return2: number){
        console.log("return2: " + return2);
      })
    }.bind(this))

      }

      logPrint(param: number, callback: (value: number) => void){
        console.log("logPrint: " + param);
        param += param
        callback(param)
      }


  render() {
    return <h1>Callback Function</h1>;
  }
}

export default R063_CallbackFunc;
