const OneBlog = ({ element }) => {
  console.log(element);
  const {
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
        <p className="text-xl font-medium opacity-60">{reading_time} min read </p>
      </div>
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="text-xl opacity-60">#{hashtags[0]}</p>
      <p className="text-xl opacity-60">#{hashtags[1]}</p>
    </div>
  );
};

export default OneBlog;
