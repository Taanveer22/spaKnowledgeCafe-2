import { useState, useEffect } from "react";
import OneBlog from "./OneBlog";

const AllBlogs = ({ handleAddToBookmark, handleMarkAsRead }) => {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    fetch("fakeData.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);
  return (
    <div className="w-full sm:w-2/3">
      {blogs.map((element) => (
        <OneBlog
          element={element}
          key={element.id}
          handleAddToBookmark={handleAddToBookmark}
          handleMarkAsRead={handleMarkAsRead}
        ></OneBlog>
      ))}
    </div>
  );
};

export default AllBlogs;
