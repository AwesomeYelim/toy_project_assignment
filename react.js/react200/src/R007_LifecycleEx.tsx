import React, { Component } from 'react';

interface R007Props {
    prop_value?: string;
}

interface R007State {
    tmp_state?: boolean;
}

class R007_LifecycleEx extends Component<R007Props, R007State> {
    static getDerivedStateFromProps(props: R007Props, state: R007State){
        console.log('2. getDerivedStateFromProps Call :' + props.prop_value);
        return {};
    }

    constructor(props: R007Props) {
        super(props);
        this.state = {};
        console.log('1. constructor Call');
    }
    
    componentDidMount(){
        console.log('4. componentDidMount Call');
        console.log('5. tmp_state : ' + this.state.tmp_state);
    }
    render(){
        console.log('3. render Call');
        return (
            <h2>[THIS IS CONSTRUCTOR FUNCTION]</h2>
        )
    }
}


export default R007_LifecycleEx;