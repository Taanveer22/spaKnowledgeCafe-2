import BookMarks from "./BookMarks";
import AllBlogs from "./components/AllBlogs";
import Header from "./components/Header";

function App() {
  return (
    <>
      <Header></Header>
      <div className="w-11/12 mx-auto flex">
        <AllBlogs></AllBlogs>
        <BookMarks></BookMarks>
      </div>
    </>
  );
}

export default App;
