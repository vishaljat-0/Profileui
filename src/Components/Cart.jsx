import React from "react";
import "remixicon/fonts/remixicon.css";

function Cart({ data }) {
  let {name, following, likes, posts, views, job, profileImg, coverImg} = data;
  console.log(views);

  return (
    <div className="h-125 relative bg-amber-50 rounded-2xl p-3 w-80">
      <div
        className="coverphoto rounded-2xl bg-cover bg-center bg-no-repeat relative h-40 w-full bg-red-200"
        style={{
          backgroundImage:
            `url("${coverImg}")`,
        }}
      >
        <span
          className=" absolute  flex justify-center items-center right-1 top-2 bg-gray-500
      
      text-2xl cursor-pointer hover:bg-gray-700 transition h-10 w-10 rounded-full text-black"
        >
          {following ? <i className="ri-add-line"></i> : <i className="ri-close-line"></i>}
        </span>
      </div>

      <div
        className="userprofile absolute  top-30 left-23 flex justify-center items-center
  w-32 h-32 rounded-full
  p-0.5
  bg-linear-to-r from-red-400 via-purple-400 to-blue-400
"
      >
        <img
          className="w-full h-full rounded-full object-cover"
          src={profileImg}
          alt=""
        />
      </div>
      <div className=" pt-2 description mt-20 text-center w-full">
        <h1 className=" pb-2  text-amber-950 uppercase font-extralight  text-3xl ">
          {name}
        </h1>
        <p className="capitalize font-semibold opacity-80 ">
          {job}
        </p>
      </div>
      <div
        className="w-full h-24 mt-5 flex justify-between items-center px-8 
  rounded-2xl bg-linear-to-r from-zinc-700 to-zinc-800 
  shadow-xl backdrop-blur-md"
      >
        <div className="likes  flex flex-col   items-center ">
          <h1 className=" text-2xl font-semibold text-white tracking-wide   ">
            {likes}
          </h1>
          <p className=" text-sm uppercase text-white/60 tracking-wider">
            likes
          </p>
        </div>
        <div className="posts flex flex-col items-center">
          <h1 className="text-2xl font-semibold  text-white tracking-wide  ">
            {posts}
          </h1>
          <p className="text-sm uppercase text-white/60 tracking-wider">
            posts
          </p>
        </div>
        <div className="views flex flex-col items-center ">
          <h1 className="text-2xl font-semibold text-white tracking-wide  ">
            {views}
          </h1>
          <p className=" text-sm uppercase text-white/60 tracking-wider">
            views
          </p>
        </div>
      </div>
      <div className="socials flex justify-center items-center gap-5 mt-3">
        <span
          className="text-xl 
    hover:text-pink-500 transition cursor-pointer"
        >
          <i className="ri-instagram-line"></i>
        </span>

        <span
          className="text-xl 
    hover:text-sky-400 transition cursor-pointer"
        >
          <i className="ri-twitter-x-fill"></i>
        </span>

        <span
          className="text-xl 
    hover:text-gray-300 transition cursor-pointer"
        >
          <i className="ri-threads-line"></i>
        </span>
      </div>
    </div>
  );
}

export default Cart;
