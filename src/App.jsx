import BookMarks from "./BookMarks";
import AllBlogs from "./components/AllBlogs";
import Header from "./components/Header";

function App() {
  // const [bookMarks, setBookMarks] = useState([]);
  const handleAddToBookmark = (blog) => {
    console.log("bookmark click", blog);
  };
  return (
    <>
      <Header></Header>
      <div className="w-11/12 mx-auto flex">
        <AllBlogs handleAddToBookmark={handleAddToBookmark}></AllBlogs>
        <BookMarks></BookMarks>
      </div>
    </>
  );
}

export default App;
