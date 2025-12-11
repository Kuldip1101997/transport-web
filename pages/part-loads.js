import React from "react";
import GetInTouch from "@/components/get-in-touch";
import InfoHub from "@/components/info-hub";

function PartLoads() {
  return (
    <div className=" min-h-screen bg-white">
      <section
        className="md:h-96 h-auto bg-custom-bg"
        style={{
          backgroundImage: `url(ross-sneddon-b.jpg)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="md:h-96 h-auto bg-custom-bg">
          <div className=" flex-col justify-center items-start ">
            <p className="text-white pt-10 md:pr-0 pr-10	md:pl-20 pl-10  md:text-left">
              <a className="px-1  md:text-base text-xs">Home</a>
              <span className="pl-2 pr-2">|</span>
              <a className="px-1  md:text-base text-xs">
                About Global Transport
              </a>
              <span className="pl-2 pr-2">|</span>
              <a className="px-1  md:text-base text-xs">How We Work</a>
              <span className="pl-2 pr-2">|</span>
              <a className="px-1  md:text-base text-xs font-medium">
                Part Loads
              </a>
            </p>
          </div>
          {/* <div className="flex flex-col justify-center items-center md:p-0 p-8">
            <p className="text-white md:text-5xl text-4xl text-center md:font-bold font-medium md:pt-20 mb-5">
              Part Loads
            </p>
            <p className="text-white md:text-xl text-base	 text-center md:w-1/2 md:mb-0 mb-5">
              Waller Transport has established strong relationships with
              thousands of hauliers across the UK and Europe, allowing us to
              deliver an efficient full loads service.
            </p>
          </div> */}
        </div>
      </section>
      <div className="md:flex justify-center items-center w-full h-full -mt-8 hidden ">
        <button
          type="button"
          className="text-black bg-white font-medium md:text-2xl border-y-2	border-l-2	border-r-2 	 border-red-700 text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-68	w-52 "
        >
          Quick Enquiry
        </button>
      </div>

      <section className="py-10">
        <div className="grid md:grid-cols-2 grid-cols-1 md:h-screen ">
          <div className="flex flex-col justify-center md:h-full h-auto  md:pt-10 md:pl-10 md:pr-10 md:pb-10 pt-10 pl-10 pr-10 pb-0">
            <p className="text-black md:text-5xl text-2xl font-semibold	">
              Efficient & Cost-Effective Transport of Full Loads
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              If you’re looking for ways to reduce the time and cost involved in
              transporting multiple timetabled full loads, Global Transport has
              the expertise to help.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-0 py-3">
              Our scalable approach gives customers access to an international
              network of over 50,000 vehicles. Added to our own dedicated fleet
              and 50+ years of industry experience, this means efficiency and
              reliability are assured.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              We take the time to understand your business in order to recommend
              the most appropriate transport solution. You will find that our
              rates are competitive, while our attention to detail and level of
              ownership will save you the hassle of coordinating and monitoring
              your full load logistics.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-0 py-3">
              Get in touch if you would like to discuss your full load planning
              requirements.
            </p>
            <div className="flex justify-start w-full md:pt-10 pt-10 md:pb-10 pb-0">
              <button
                type="button"
                className="text-white bg-red-700 font-medium md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-52	w-36 "
              >
                Get in Touch
              </button>
            </div>
          </div>
          <div className=" md:h-screen h-auto w-full ">
            <img
              className=" md:h-screen h-80 w-full md:pt-10 md:pr-10 md:pb-10 md:pl-10 pt-5 pr-10 pb-0 pl-10"
              src="/shutterstock.jpg"
            />
          </div>
        </div>
      </section>

      <GetInTouch />

      {/* <InfoHub /> */}
    </div>
  );
}

export default PartLoads;
