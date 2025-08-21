import React, { Component } from 'react';
import DetailPost from './DetailPost';

interface Post {
    id: number;
    title: string;
    content: string;
    author: string;
}

interface ListPostState {
    posts: Post[];
}

class ListPost extends Component<object, ListPostState> {
    state: ListPostState = {
        posts: [
            {
                id: 1,
                title: 'Tại sao nên học ReactJS',
                content: 'Học ReactJS để dễ làm',
                author: 'David',
            },
            {
                id: 2,
                title: 'Props trong ReactJS',
                content: 'Props giúp truyền dữ liệu từ component con xướng component cha',
                author: 'Linda',
            },
            {
                id: 3,
                title: 'State trong ReactJS là gì?',
                content: 'State giúp lưu trữ dữ liệu bên trong component',
                author: 'David',
            },
        ],
    };

    render() {
        const { posts } = this.state;
        return (
            <div className="p-4 bg-gray-100 min-h-screen">
                <h1 className="text-2xl font-bold mb-4">Danh sách bài viết</h1>
                <ul className="space-y-4">
                    {posts.map((post) => (
                        <li key={post.id} className="bg-white p-4 rounded shadow">
                            <DetailPost post={post} />
                        </li>
                    ))}
                </ul>
            </div>
        );
    }
}

export default ListPost;