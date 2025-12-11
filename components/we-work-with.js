import React from "react";

function WeWorkWith() {
  return (
    <section className="pb-10">
      <div className="flex flex-col justify-center items-center pt-10">
        <p className="text-black md:text-5xl text-2xl font-semibold ">
          We Work With
        </p>
        <div className="grid md:grid-cols-6 grid-cols-3  mt-16 w-full ">
          <div className="w-full	flex justify-center items-center">
            <img
              className="md:w-3/12 w-20 md:h-3/12 pb-3 pb-auto"
              src="/john-lewis.png"
            />
          </div>
          <div className="flex justify-center items-center">
            <img
              className="md:w-3/12 w-20 md:h-3/12 pb-3  pb-auto"
              src="/mands.png"
            />
          </div>
          <div className="w-full	flex justify-center items-center">
            <img
              className="md:w-3/12 w-20 md:h-3/12 pb-3  pb-auto"
              src="/amazon.png"
            />
          </div>
          <div className="w-full	flex justify-center items-center">
            <img className="md:w-3/12 w-20 md:h-3/12" src="/aldi.png" />
          </div>
          <div className="w-full	flex justify-center items-center">
            <img className="md:w-3/12 w-20 md:h-3/12" src="/asda.png" />
          </div>
          <div className="w-full	flex justify-center items-center">
            <img className="md:w-3/12 w-20 md:h-3/12" src="/wilko.png" />
          </div>
        </div>
        {/* <div className="grid md:grid-cols-2  grid-cols-1 p-10">
          <div className="flex flex-col justify-center items-start h-full  md:p-8 p-0">
            <p className=" text-red-600 md:text-xl text-sm		 md:pt-14		pt-0">
              DELIVERING EXPERTISE
            </p>
            <p className="text-black md:text-5xl	text-xl			md:font-bold	font-medium		py-5">
              Experts in delivering peace of mind as well as cargo
            </p>
            <p className="text-black md:text-2xl text-base			pb-10">
              With Waller Transport, what you see is what you get. We don’t
              pretend to be something we’re not. As a family business with a
              rich heritage in logistics, you can always rely on us to deliver
              an honest, efficient and fair service. We truly believe we have
              created a company that anybody would want to work with.
            </p>

            <button
              type="button"
              className="text-white bg-red-700 font-medium 	md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-16	h-10 	md:w-56	w-44	 "
            >
              Meet The Team
            </button>
          </div>
          <div className="  w-full pt-5 pt-auto">
            <img className="w-full	" src="/Logistics-Solution.jpg" />
          </div>
        </div> */}
      </div>
    </section>
  );
}

export default WeWorkWith;
