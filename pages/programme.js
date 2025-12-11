import React from "react";
import Image from "next/legacy/image";

const programme = (props) => {
  const { constant } = props;
  return (
    <div className=" bg-white py-5">
      <div className="flex flex-col justify-center items-center ">
        <p className="text-black md:text-7xl text-lg text-center font-bold">
          {constant?.program?.title}
        </p>
        <p className="text-black md:text-2xl text-sm text-center  md:mt-10 mt-2 p-2 md:w-2/3 w-full">
          {constant?.program?.desc}
        </p>
        {/* <p className="text-black md:text-3xl text-sm text-center font-medium md:mt-10 mt-2p-2 md:w-2/3 w-full">
          A full programme will be sent to ticket holders before the festival
          opens.
        </p> */}
      </div>
      <div className="md:py-10 py-5  flex flex-col justify-center items-center  md:mt-10 mt-2">
        <p className="text-black md:text-5xl text-lg text-center font-bold">
          {constant?.mainFest?.title}
        </p>
        <p className="text-black md:text-2xl text-sm text-center  md:mt-10 mt-2 p-2 md:w-2/3 w-full">
          {constant?.mainFest?.desc}
        </p>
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
      {/* <div className="md:py-10 py-2 w-full overflow-hidden md:mt-10 mt-2">
        <div className="grid md:grid-cols-2 grid-cols-1 w-full md:mt-10 mt-2 ">
          <div className="grid grid-cols-1">
            <p className="text-black md:text-6xl text-lg sm:text-left text-center md:pl-10 font-bold">
              MAIN FESTIVAL SITE
            </p>
          </div>
          <div className="grid grid-cols-1">
            <div className="w-full relative ml-0  md:h-[30rem] h-56  md:m-2 m-1">
              <Image
                         alt=''
                src={"/img2.jpeg"}
                layout="fill"
                objectFit="contain"
                className="animate-fadeIn"
              />
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default programme;
