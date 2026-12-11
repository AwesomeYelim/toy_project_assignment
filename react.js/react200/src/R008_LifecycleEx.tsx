import React, { Component } from 'react';

interface R008Props {
    prop_value?: string;
}

interface R008State {
    tmp_state?: boolean;
    tmp_state2?: boolean;
}

class R008_LifecycleEx extends Component<R008Props, R008State> {
    static getDerivedStateFromProps(props: R008Props, state: R008State){
        console.log(`2. getDerivedStateFromProps Call : ${props.prop_value}`);
        return {};
    }

    constructor(props: R008Props) {
        super(props);
        this.state = {};
        console.log('1. constructor Call');
    }
    
    componentDidMount(){
        console.log('4. componentDidMount Call');
        console.log(`5. tmp_state : ${this.state.tmp_state}`);
        this.setState({tmp_state2 : true})
    }

    shouldComponentUpdate(props: R008Props, state: R008State) {
        console.log(`6. shouldComponentUpdate Call / tmp_state2 = ${state.tmp_state2}`);
        // 원래처럼 undefined 면 React 가 false 로 본다
        return state.tmp_state2!
    }

    render(){
        console.log('3. render Call');
        return (
            <h2>[THIS IS CONSTRUCTOR FUNCTION]</h2>
        )
    }
}


export default R008_LifecycleEx;