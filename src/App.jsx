import React, { useCallback, useEffect, useState } from 'react';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [chunk, setChunk] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts');
      const data = await res.json();
      setPosts(data);
    };
    fetchData();
  }, []);

  useEffect(() => {
    setChunk(posts.slice((pageNumber - 1) * 10, pageNumber * 10));
  }, [posts, pageNumber]);

  const handleClick = useCallback((i) => setPageNumber(i), []);

  return (
    <>
      <h1>Posts</h1>
      <Posts data={chunk} />
      <Pagination length={posts.length / 10} handleClick={handleClick} />
    </>
  );
}

export default App;

const Posts = React.memo(({ data }) => {
  return (
    <ul>
      {data.map((i) => (
        <li key={i.id}>
          {i.id}. {i.title}
        </li>
      ))}
    </ul>
  );
});

const Pagination = React.memo(({ length, handleClick }) => {
  const pagination = Array.from({ length }, (_, i) => i);

  return (
    <ul className="pagination">
      {pagination.map((i) => (
        <li key={i} onClick={() => handleClick(i + 1)}>
          {i + 1}
        </li>
      ))}
    </ul>
  );
});
