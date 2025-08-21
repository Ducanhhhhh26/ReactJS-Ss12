import React, { Component } from 'react'
interface Information {
    id: number,
    name: string,
    birthday: string,
    address: string,
}
export default class Exercise02 extends Component<object, Information> {
    constructor(props: object) {
        super(props);
        this.state = {
            id: 1,
            name: "Nguyen Duc Anh",
            birthday: "24/03/2006",
            address: "Ha Noi",
        }
    }
    render() {
        return (
            <>
                <div>Thông tin cá nhân</div>
                <div>ID: {this.state.id}</div>
                <div>Họ và tên: {this.state.name}</div>
                <div>Ngày sinh: {this.state.birthday}</div>
                <div>Địa chỉ: {this.state.address}</div>
            </>


        )
    }
}
