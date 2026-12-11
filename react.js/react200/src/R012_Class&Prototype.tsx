import React, { Component } from 'react';

class ClassPrototype extends Component {
 
    constructor(props: {}) {
        super(props);
        this.state = {};
    }
    
    componentDidMount(){
       // ES5 prototype
       interface ExamCount {
           number: string;
           showNum(): void;
       }
       // ES5 생성자 함수는 TS 가 new 시그니처를 추론하지 못해 생성자 타입으로만 알려 준다
       type ExamCountConstructor = new (num: string) => ExamCount;

       var ExamCountFunc = (function(){
           function ExamCount(this: ExamCount, num: string){
               this.number = num;
           }
           ExamCount.prototype.showNum = function(this: ExamCount){
               console.log('1. react_' + this.number);
           };
           return ExamCount as unknown as ExamCountConstructor;
       }());

       var cnt = new ExamCountFunc('200');
       cnt.showNum();

       //ES6 class
       class ExamCountClass {
           number2: string;
           constructor(num2: string){
               this.number2 = num2;
           }
           showNum(){
               console.log(`2. react_${this.number2}`);
           }
       }

       var cnt2 = new ExamCountClass('2hundred');
       cnt2.showNum();
    }


    render(){
        return (
            <h2>[THIS IS Class]</h2>
        )
    }
}


export default ClassPrototype;