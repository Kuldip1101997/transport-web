import React from "react";
import Image from "next/image";

const Ticket = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 md:mt-10 mt-2">
      <div className="grid grid-cols-1 mx-5 border-2 rounded-xl h-[30rem]">
        <div className="flex justify-between items-center p-5 border-b-2 ">
          <div>
            <p className="text-black md:text-xl text-sm text-center font-bold mt-2">
              YOUR SELECTIONS
            </p>
          </div>
          <div>
            <p className="text-black md:text-xl text-sm text-center font-bold mt-2">
              CLEAR
            </p>
          </div>
        </div>
        <div className="flex justify-between items-start p-5 border-b-2 h-60 w-full">
          <div>
            <p className="text-black md:text-xl text-sm  font-bold mt-2 w-2/3">
              2x Golden Ticket 28 - 30 June 2023
            </p>
          </div>
          <div>
            <p className="text-black md:text-xl text-sm text-center font-bold mt-2">
              REMOVE
            </p>
          </div>
        </div>
        <div className="flex justify-center items-start p-5 border-b-2 w-full">
          <div>
            <p className="text-black md:text-xl text-center text-sm  font-bold mt-2 ">
              Total: $2,342.36
            </p>
          </div>
        </div>
        <div className="flex justify-center items-start p-5 bg-gray-100 w-full rounded-b-xl">
          <div>
            <p className="text-black md:text-xl text-center text-sm  font-bold mt-2 ">
              SUBMIT
            </p>
          </div>
        </div>
      </div>
      <div className="grid  grid-cols-1 mx-5 col-span-2 md:mt-0 mt-2">
        {[1, 2, 3].map((item) => (
          <div
            className="grid md:grid-cols-3 grid-cols-1 rounded-xl border-2  bg-gray-100 mb-5 p-2 "
            key={item}
          >
            <div className="bg-white md:p-10 md:m-10  md:w-auto w-full flex flex-col items-center justify-center">
              <p className="text-black md:text-xl text-sm text-center font-bold">
                We Outside Package
              </p>
              <p className="text-black md:text-xl text-sm text-center font-bold tracking-wide ">
                SKYTERRACE
              </p>
              <div className="flex items-center justify-center md:mt-10 mt-2">
                <p className="text-black md:text-xl text-lg text-center font-bold md:mx-10 mx-2">
                  BURNA BOY
                </p>
              </div>
              <div className="flex items-center justify-center flex-wrap  w-full">
                <p className="text-black md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  AYA NAKAMURA
                </p>
                <p className="text-red-700 md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  -
                </p>
                <p className="text-black md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  POPCAAN
                </p>
                <p className="text-red-700 md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  -
                </p>
                <p className="text-black md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  AYRA STARR
                </p>
                <p className="text-red-700 md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  -
                </p>
                <p className="text-black md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  OXLADE THE COMPOSERS
                </p>
                <p className="text-red-700 md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  -
                </p>
                <p className="text-black md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  NELSON FREITAS
                </p>
                <p className="text-red-700 md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  -
                </p>
                <p className="text-black md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  NISSI
                </p>
                <p className="text-red-700 md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  -
                </p>
                <p className="text-black md:text-md text-sm text-center font-bold md:mx-2 mx-2">
                  CAMIDOH
                </p>
              </div>
              <div className="md:h-32 md:w-32 h-20 w-20 relative  ">
                <Image
                  alt=""
                  src={"/fest_logo.jpeg"}
                  alt="icon"
                  layout="fill" // required
                  objectFit="cover"
                  className="rounded-full"
                ></Image>
              </div>
            </div>
            <div className="md:p-10 flex flex-col col-span-2 justify-between ">
              <div>
                <p className="text-black md:text-xl text-sm  font-bold mt-2">
                  We Outside Package | Wednesday 28th June
                </p>
                <p className="text-black md:text-md text-sm  font-bold mt-2">
                  $1,320.00
                </p>
              </div>
              <div>
                <p className="text-black md:text-md text-sm  font-bold ">
                  Included:
                </p>
                <div className="grid md:grid-cols-2 grid-cols-1 border-b-2 border-black pb-10">
                  <p className="text-black md:text-md text-sm  font-bold mt-2">
                    * Access to the Sky Terrace for 4 people
                  </p>
                  <p className="text-black md:text-md text-sm  font-bold mt-2">
                    * Best view of the main stage on a raised platform
                  </p>
                  <p className="text-black md:text-md text-sm  font-bold mt-2">
                    * Private table with dedicated bar
                  </p>
                  <p className="text-black md:text-md text-sm  font-bold mt-2">
                    * Order food directly to your table
                  </p>
                  <p className="text-black md:text-md text-sm  font-bold mt-2">
                    * Complimentary bottle of Champagne
                  </p>
                  <p className="text-black md:text-md text-sm  font-bold mt-2">
                    * Luxury toilets
                  </p>
                </div>
                <div className="grid grid-cols-2 py-5 border-b-2 border-black">
                  <div className="flex justify-center items-center border-2 bg-white rounded-lg mr-2 h-12">
                    <p className="text-black md:text-lg text-sm  font-bold ">
                      QTY
                    </p>
                    <p className="text-black md:text-xl text-sm  font-bold  mx-2">
                      -
                    </p>
                    <p className="text-black md:text-lg text-sm  font-bold ">
                      0
                    </p>
                    <p className="text-black md:text-xl text-sm  font-bold  mx-2">
                      +
                    </p>
                  </div>
                  <button
                    type="button"
                    className="text-black bg-white border-2 hover:bg-blue-800 focus:ring-4 focus:outline-none  font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-3 md:mr-0 "
                  >
                    SELECT
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticket;
