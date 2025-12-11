import React from "react";
import Image from "next/legacy/image";

export default function Lineup(props) {
  const { constant } = props;
  return (
    <>
      <div className=" bg-white ">
        <p className="text-black md:text-7xl text-lg text-center font-bold py-5">
          {constant?.lineupTitle}
        </p>
        {constant?.lineupEvent?.map((ev, i) => (
          <div className="flex flex-col justify-center items-center" key={i}>
            <div className="bg-gray-100 md:w-1/2 w-full mt-5 rounded-md">
              <p className="text-black md:text-2xl text-lg text-left font-semibold py-4 pl-2">
                <span className="md:text-3xl text-lg font-bold">
                  {ev?.date} :{" "}
                </span>
                {ev?.title}
              </p>
            </div>
          </div>
        ))}
        <div className="grid md:grid-cols-3 grid-cols-1 w-full md:mt-10 mt-5 bg-gray-100">
          {constant?.imges.map((img) => (
            <div className="grid grid-cols-1" key={img}>
              <div className="w-full relative ml-0  md:h-96 h-56  md:m-2 m-1 rounded">
                <Image
                  alt=""
                  src={img}
                  layout="fill"
                  objectFit="contain"
                  className="animate-fadeIn "
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
