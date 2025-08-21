import React, { Component } from 'react';
import Children_Comp from './Children_Comp';

interface ParentCompState {
    name: string;
}

class Parent_Comp extends Component<object, ParentCompState> {
    state: ParentCompState = {
        name: 'Nguyen Duc Anh',
    };
    render() {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
                <h1 className="text-2xl font-bold mb-4">Component Cha:{this.state.name}</h1>
                <Children_Comp name={this.state.name} />
            </div>
        );
    }
}

export default Parent_Comp;