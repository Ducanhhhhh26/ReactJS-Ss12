import React, { Component } from 'react';

interface ChildrenCompProps {
    name: string;
}

class Children_Comp extends Component<ChildrenCompProps> {
    render() {
        return (
            <div className="bg-blue-100 p-4 rounded shadow">
                <h2 className="text-xl font-semibold">Component Con:{this.props.name}</h2>
            </div>
        );
    }
}

export default Children_Comp;