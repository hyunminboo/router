import React from 'react';
import { Link } from 'react-router-dom';
// 아까 만든 data 폴더의 Boder.js에서 데이터를 가져옵니다.
import { communityPosts } from '../data/board.js'; 

const Board = () => {
  return (
    <section className="board-container">
      <div className="inner">
        <h2>커뮤니티 게시판</h2>
        <ul className="post-list">
          {communityPosts.map((post) => (
            <li key={post.id} className="post-item">
              <Link to={`/board/${post.id}`} className="post-link">
                <div className="post-content">
                  <h3>{post.title}</h3>
                  <p>{post.content}</p>
                </div>
                <span className="view-more">자세히 보기 &gt;</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Board;