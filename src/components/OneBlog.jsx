import { FaRegBookmark } from "react-icons/fa";

const OneBlog = ({ element, handleAddToBookmark, handleMarkAsRead }) => {
  // console.log(element);
  const {
    id,
    cover,
    title,
    author,
    author_img,
    posted_date,
    reading_time,
    hashtags,
  } = element;
  return (
    <div className="p-5 space-y-4 mb-10">
      <img className="w-full rounded-lg" src={cover} alt="" />
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <img className="w-16" src={author_img} alt="" />
          <div className="">
            <h3 className="text-2xl font-semibold">{author}</h3>
            <p className="text-lg opacity-60">{posted_date}</p>
          </div>
        </div>
        <div className="bg-green-700 p-2 rounded-sm text-xl font-medium opacity-60 flex items-center gap-2">
          <p>{reading_time} min read</p>
          <button
            onClick={() => handleAddToBookmark(element)}
            className="text-red-600"
          >
            <FaRegBookmark />
          </button>
        </div>
      </div>
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="text-xl opacity-60">#{hashtags[0]}</p>
      <p className="text-xl opacity-60">#{hashtags[1]}</p>
      <button
        onClick={() => handleMarkAsRead(reading_time, id)}
        className="bg-purple-500 font-semibold text-xl p-2 rounded-sm"
      >
        Mark as read
      </button>
    </div>
  );
};

export default OneBlog;
