import React, { Component } from 'react';

interface Name {
    name: string;
}

export default class Exercise01 extends Component<object, Name> {
    constructor(props: object) {
        super(props);
        this.state = {
            name: "Duc Anh Cua Lo"
        };
    }

    render() {
        const { name } = this.state;
        return (
            <div>Ho va ten: {name}</div>
        );
    }
}