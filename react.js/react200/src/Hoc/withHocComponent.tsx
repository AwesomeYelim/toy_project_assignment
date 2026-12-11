import React from 'react';

export default function withHocComponent<P extends object>(
    InComponent: React.ComponentType<P>,
    InComponentName: string,
) {
    return class OutComponent extends React.Component<P> {
        componentDidMount() {
            console.log('3. InComponentName: ' + InComponentName)
        }
        render(){
            console.log('1. InComponent render')
            return (<InComponent {...this.props}/>)
        }
    }
}