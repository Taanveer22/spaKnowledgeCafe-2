const OneBookMark = ({ item }) => {
  // console.log(item);
  const { title } = item;
  return (
    <div>
      <h1 className="text-lg bg-slate-300 p-2 m-2 rounded-md">{title}</h1>
    </div>
  );
};

export default OneBookMark;
