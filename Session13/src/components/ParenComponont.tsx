import React, { Component } from 'react';
// import ChildrenComponent from './Children_Comp';
import ChildrenComponent from './ChildrenComponent';

interface Product {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

interface ParentCompState {
    product: Product;
}

class ParenComponont extends Component<object, ParentCompState> {
    state: ParentCompState = {
        product: {
            id: 1,
            name: 'Bưởi ba roi',
            price: 12000,
            quantity: 6,
        },
    };

    render() {
        const { product } = this.state;
        return <ChildrenComponent product={product} />;
    }
}

export default ParenComponont;