import React, { Component } from 'react';

interface R006Props {
    prop_value?: string;
}

interface R006State {
    tmp_state?: boolean;
}

class R006_LifecycleEx extends Component<R006Props, R006State> {
    static getDerivedStateFromProps(props: R006Props, state: R006State){
        console.log('2. getDerivedStateFromProps Call :' + props.prop_value);
        return {};
    }

    constructor(props: R006Props) {
        super(props);
        this.state = {};
        console.log('1. constructor Call');
    }
    
    render(){
        console.log('3. render Call');
        return (
            <h2>[THIS IS CONSTRUCTOR FUNCTION]</h2>
        )
    }
}


export default R006_LifecycleEx;