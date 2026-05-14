import React from "react";

const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>

      <button className="py-2 px-5 bg-amber-600 rounded-lg text-white inline-block mb-6 text-2xl font-bold">
        <Link to={"/shop"}>Shop</Link>
      </button>
    </div>
  );
};

export default Home;
