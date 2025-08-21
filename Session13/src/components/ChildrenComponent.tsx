import React, { Component } from 'react';

interface Product {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

interface ChildrenCompProps {
    product: Product;
}

class ChildrenComponent extends Component<ChildrenCompProps> {
    render() {
        const { product } = this.props;
        return (
            <div>
                <h2>Dữ liệu trong component con</h2>
                <p>Id: {product.id}</p>
                <p>Product name: {product.name}</p>
                <p>Price: {product.price.toLocaleString('vi-VN')} đ</p>
                <p>Quantity: {product.quantity}</p>
            </div>
        );
    }
}

export default ChildrenComponent;