import React from "react";

function HaulierPartners() {
  return (
    <div className=" min-h-screen bg-white">
      <section
        className="md:h-full h-auto bg-custom-bg"
        style={{
          backgroundImage: `url(Haulier-Partners-scaled.jpg)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="md:h-full h-auto bg-custom-bg">
          <div className=" flex-col justify-center items-start ">
            <p className="text-white pt-10 md:pr-0 pr-10	md:pl-20 pl-10 text-center md:text-left">
              <a className="px-1  md:text-base text-xs">Home</a>
              <span className="pl-2 pr-2">|</span>
              <a className="px-1  md:text-base text-xs">
                About Global Transport
              </a>
              <span className="pl-2 pr-2">|</span>
              <a className="px-1  md:text-base text-xs">How We Work</a>
              <span className="pl-2 pr-2">|</span>
              <a className="px-1  md:text-base text-xs font-medium">
                Haulier Partners Subcontractors
              </a>
            </p>
          </div>
          <div className="grid md:grid-cols-2 grid-cols-1 md:h-screen ">
            <div className="flex flex-col md:pt-40 pt-10 pl-10 pb-10 md:pr-0 pr-10">
              <p className="text-white md:text-5xl text-4xl font-semibold	">
                Supporting Hauliers in the UK and Europe
              </p>
              <p className="text-white md:text-2xl text-sm md:font-medium font-normal md:py-5 py-3">
                The strong relationships we have established with hauliers and
                owner-drivers has been pivotal to the success of Waller
                Transport. Our ever-growing network of haulage partners gives us
                access to an array of different vehicles, enabling us to deliver
                efficient transport solutions to customers in almost any sector.
              </p>
            </div>
          </div>
          {/* <div className="flex justify-center items-center w-full h-full  md:hidden pb-10">
            <button
              type="button"
              className="text-white bg-red-700 font-medium md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
            >
              Make a Quick Enguiry
            </button>
          </div> */}
        </div>
      </section>
      <div className="md:flex justify-center items-center w-full h-full -mt-8 hidden ">
        <button
          type="button"
          className="text-black bg-white font-medium md:text-2xl border-y-2	border-l-2	border-r-2 	 border-red-700 text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
        >
          Make a Quick Enguiry
        </button>
        <button
          type="button"
          className="text-black bg-white font-medium md:text-2xl border-y-2 border-r-2  border-red-700	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
        >
          Make a Quick Enguiry
        </button>
      </div>

      <section>
        <div className="grid md:grid-cols-2 grid-cols-1">
          <div className="flex flex-col justify-center md:h-full h-auto  p-10">
            <p className="text-black md:text-5xl text-xl	 font-medium">
              What Are We Looking For?
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              We are always interested in hearing from anyone who owns, or has
              access to, a lorry or other heavy goods vehicle. Our depots are
              based in
              <span className="text-red-700 md:text-2xl text-sm font-medium">
                Ipswich, Hull
              </span>
              and Liverpool, with a lot of of our work coming from the adjacent
              ports including Seaforth Container Terminal, Port of Felixstowe,
              Port of Immingham, and Tilbury and London Gateway Ports. We also
              run a European haulage service from Scotland. Much of our
              day-to-day load planning involves the onward dispatch of
              palletised goods, as well as more specialist loads such as stone,
              waste, timber and steel coils.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-0">
              Because some of our customers have very specific requirements,
              often involving out of gauge cargo, we would also be interested in
              hearing from people who have access to, or ideally own any of the
              following vehicle types.
            </p>
            <div className="grid md:grid-cols-2 md:gap-10 gap-0 grid-cols-1">
              <div>
                <p className="text-black md:text-xl text-base py-5">Flatbeds</p>
                <hr className="md:border-b-2 border-b-1 border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">Hiabs</p>
                <hr className="md:border-b-2 border-b-1  border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">A-frames</p>
                <hr className="md:border-b-2 border-b-1 border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Skeleton trailers
                </p>
                <hr className="md:border-b-2 border-b-1  border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Extended trailers
                </p>
                <hr className="md:border-b-2 border-b-1  border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Tautliners
                </p>
                <hr className="md:border-b-2 border-b-1  border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Stepframes
                </p>
                <hr className="md:border-b-2 border-b-1  border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Curtainsiders
                </p>
                <hr className="md:border-b-2 border-b-1  border-gray-200 my-1.5" />
              </div>
            </div>
            <div className="flex justify-start w-full md:pt-10 pt-10 md:pb-10 pb-0">
              <button
                type="button"
                className="text-white bg-red-700 font-medium md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-52	w-36 "
              >
                Get in Touch
              </button>
            </div>
          </div>
          <div className=" md:h-screen h-auto w-full md:pt-10 md:pr-10 md:pb-10 md:pl-10 pt-0 pr-10 pb-0 pl-10">
            <img
              className=" md:h-screen h-80 w-full md:mt-32 mt-0"
              src="/haulage-6.jpg"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="grid md:grid-cols-2 grid-cols-1 md:h-screen ">
          <div className=" md:h-screen h-auto w-full ">
            <img
              className=" md:h-screen h-80 w-full md:pt-10 md:pl-10 md:pr-10 md:pb-10 pt-0 pl-10 pr-10 pb-0"
              src="Haulage-Company-UK.png"
            />
          </div>
          <div className="flex flex-col justify-center md:h-full h-auto  p-10">
            <p className="text-black md:text-5xl text-xl	 font-semibold	">
              Why Work with Global Transport?
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              As a family-run business that has been trading for over 50 years,
              we pride ourselves on providing hauliers with regular loads,
              competitive rates and friendly payment terms. Our dedicated team
              is always on hand to help with any problems, providing live
              traffic updates as we would for own trucks.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              Our sophisticated traffic system will ensure you receive detailed
              loading and delivery instructions, minutes after taking on the
              job. With loyal customers across the UK, we will always be able to
              find you a load.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              Take a look at our UK Loads page to see the loads that are
              currently available exclusively through Waller Transport, or get
              in touch to find out how you can start working with us.
            </p>
            <div className="flex justify-start w-full py-10">
              <button
                type="button"
                className="text-white bg-red-700 font-medium md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-40	w-36 "
              >
                About Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HaulierPartners;
