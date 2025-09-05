import AllBookMarks from "./components/AllBookMarks";
import AllBlogs from "./components/AllBlogs";
import Header from "./components/Header";
import { useState } from "react";

function App() {
  const [bookMarks, setBookMarks] = useState([]);
  const [readingTime, setReadingTime] = useState(0);
  const handleAddToBookmark = (element) => {
    // console.log("bookmark click", element);
    const newBookMarks = [...bookMarks, element];
    setBookMarks(newBookMarks);
  };
  const handleMarkAsRead = (markedTime, selectedId) => {
    // console.log("mark as read clicked", markedTime);
    const newReadingTime = readingTime + markedTime;
    setReadingTime(newReadingTime);
    // console.log("remove bookmark", selectedId);
    const remainingBookmarks = bookMarks.filter(
      (item) => item.id !== selectedId
    );
    setBookMarks(remainingBookmarks);
  };
  return (
    <>
      <Header></Header>
      <div className="w-11/12 mx-auto flex">
        <AllBlogs
          handleAddToBookmark={handleAddToBookmark}
          handleMarkAsRead={handleMarkAsRead}
        ></AllBlogs>
        <AllBookMarks
          bookMarks={bookMarks}
          readingTime={readingTime}
        ></AllBookMarks>
      </div>
    </>
  );
}

export default App;
