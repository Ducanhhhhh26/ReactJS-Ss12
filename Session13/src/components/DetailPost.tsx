import React, { Component } from 'react';

interface Post {
    id: number;
    title: string;
    content: string;
    author: string;
}

interface DetailPostProps {
    post: Post;
}

class DetailPost extends Component<DetailPostProps> {
    render() {
        const { post } = this.props;
        return (
            <div>
                <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
                <p className="text-gray-600 mb-1">ID: {post.id}</p>
                <p className="text-gray-600 mb-1">Nội dung: {post.content}</p>
                <p className="text-gray-600">Tác giả: {post.author}</p>
            </div>
        );
    }
}

export default DetailPost;