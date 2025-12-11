import React from "react";

import Ticket from "@/components/ticket";

const skyTerrace = () => {
  return (
    <div>
      <div className="bg-[url('/sky.jpeg')] bg-center bg-cover w-full relative ml-0  md:h-[40rem] h-56 grid grid-cols-1 md:grid-cols-2 pb-10">
        <div className="flex justify-center items-center">
          <p className="text-white md:text-7xl text-lg text-center font-bold">
            SKYTERRACE
          </p>
        </div>
        <div className="flex justify-center items-center flex-col px-10 ">
          <p className="text-white md:text-xl text-sm text-center font-bold">
            For our enjoyment ministers and soft life connoisseurs, experience
            the world’s biggest Afrobeats festival through our most premium
            offering available, the Sky Terrace.
          </p>
          <p className="text-white md:text-xl text-sm text-center font-bold">
            A raised platform overlooking the festival and main stage with
            private tables and bottle service.
          </p>
        </div>
      </div>
      <div className="flex justify-center items-center py-2 border-b-2">
        <p className="text-black md:text-xl text-sm text-center font-bold m-5">
          PACKAGES
        </p>
        <p className="text-black md:text-xl text-sm text-center font-bold m-5">
          BOOK
        </p>
      </div>
      <div className="flex justify-center items-center flex-col py-2 ">
        <p className="text-black md:text-xl text-sm text-center font-bold mt-2">
          Sky Terrace packages available below can accommodate up to 4 people,
          festival entry is not included with your Sky Terrace booking.
        </p>
        <p className="text-black md:text-xl text-sm text-center font-bold mt-2">
          For larger groups and bespoke bookings please contact
          skyterrace@afronation.com
        </p>
      </div>
      <Ticket />
    </div>
  );
};

export default skyTerrace;
