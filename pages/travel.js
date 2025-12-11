import React from "react";
import Image from "next/image";

const travel = () => {
  return (
    <div className=" bg-white py-5">
      <div className="flex flex-col justify-center items-center ">
        <p className="text-black md:text-7xl text-lg text-center font-bold">
          TRAVEL
        </p>
        <p className="text-black md:text-3xl text-sm text-center font-medium md:mt-10 mt-2 p-2 md:w-2/3 w-full">
          Being such a popular tourist destination, the Algarve is super easy to
          get to, making it the perfect beach location for Afro Nation Portugal.
        </p>
      </div>
      <div className="md:py-10 py-5 bg-gray-100 flex flex-col justify-center items-center  md:mt-10 mt-2">
        <p className="text-black md:text-7xl text-lg text-center font-bold">
          ACCOMMODATION
        </p>
        <p className="text-black md:text-3xl text-sm text-center font-medium md:mt-10 mt-2 p-2 md:w-2/3 w-full">
          There is a huge selection of quality hotels, villas and apartments to
          choose from.
        </p>
        <p className="text-black md:text-3xl text-sm text-center font-medium md:mt-2 mt-1 p-2 md:w-2/3 w-full">
          We recommend staying in Portimão, Alvor, Carvoeiro or Lagao to be
          within a 30 minute drive of the festival site.
        </p>
      </div>

      <div>
        <div className="w-full relative ml-0  md:h-[50rem] h-56  pb-10 ">
          <Image
            alt=""
            src={"/map.png"}
            layout="fill"
            objectFit="fill"
            className="animate-fadeIn"
          />
        </div>
      </div>

      <div className="md:py-10 py-2 w-full overflow-hidden md:mt-10 mt-2">
        <div className="grid md:grid-cols-2 grid-cols-1 w-full md:mt-10 mt-2 ">
          <div className="grid grid-cols-1 md:pl-10">
            <div className="md:py-10 py-5  flex flex-col md:justify-start md:items-start items-center">
              <p className="text-black md:text-7xl text-lg md:text-left text-center font-bold">
                FLIGHTS
              </p>
              <p className="text-black md:text-xl text-sm md:text-left text-center font-medium md:mt-5 mt-2 p-2 md:w-2/3 w-full">
                Faro International Airport is the Algarve’s only airport and can
                be reached from most major UK and European airports in under
                three hours.
              </p>
              <p className="text-black md:text-xl text-sm md:text-left text-center font-medium md:mt-2 mt-1 p-2 md:w-2/3 w-full">
                Just an hour drive away from the festival. Taxis cost around
                €55, there are also bus and coach options available.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1">
            <div className="w-full relative ml-0  md:h-[30rem] h-56  md:m-2 m-1">
              <Image
                alt=""
                src={"/img2.jpeg"}
                layout="fill"
                objectFit="contain"
                className="animate-fadeIn"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default travel;
