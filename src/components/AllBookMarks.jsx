import React from "react";
import BookMarks from "./BookMarks";
import OneBookMark from "./OneBookMark";

const AllBookMarks = ({ bookMarks, readingTime }) => {
  // console.log(bookMarks);
  return (
    <div className="w-full sm:w-1/3 p-5">
      <h1 className="text-2xl font-semibold text-red-600">
        BookMarks Selected : {bookMarks.length}
      </h1>
      {bookMarks.map((item, index) => (
        <OneBookMark item={item} key={index}></OneBookMark>
      ))}
      <h1 className="text-2xl font-semibold text-purple-600">
        Total Reading Time : {readingTime}
      </h1>
    </div>
  );
};

export default AllBookMarks;
