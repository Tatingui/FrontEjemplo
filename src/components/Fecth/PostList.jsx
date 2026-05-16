import { useEffect, useState } from "react";
import PostCard from "./PostCard";

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const URL = "https://jsonplaceholder.typicode.com/posts";

  console.log(posts);

  useEffect(() => {
    fetch(URL) //localhost:8080/products
      .then((response) => response.json())
      .then((data) => {
        setPosts(data);
      })
      .catch((error) => {
        console.error("Error al obtener los datos:", error);
      });
  }, []);

  return (
    <>
      <h1>Publicaciones</h1>
      <div>
        {posts.map((post) => (
            <PostCard
            key={post.id}
            title={post.title}
            id={post.id}
            body={post.body}
            />
        ))}
      </div>
    </>
  );
};
export default PostList;
