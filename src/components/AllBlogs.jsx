import { useState, useEffect } from "react";
const AllBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    fetch("fakeData.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);
  return (
    <div>
      <h1>total blogs : {blogs.length} </h1>
    </div>
  );
};

export default AllBlogs;
