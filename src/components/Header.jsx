import logo from "../assets/Ellipse 1.png";
const Header = () => {
  return (
    <div className="w-11/12 mx-auto my-4 flex justify-between items-center border-b-2 border-gray-300">
      <h1 className="text-4xl font-bold mb-2">Knowledge Cafe</h1>
      <img className="w-12 mb-2" src={logo} alt="" />
    </div>
  );
};

export default Header;
