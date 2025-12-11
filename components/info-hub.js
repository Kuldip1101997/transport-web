import React from "react";

function InfoHub() {
  return (
    <section>
      <div
        style={{
          background: "#F8F8F8",
        }}
      >
        <div className="flex flex-col justify-center items-center h-4/6	 p-8">
          <p className=" text-red-600 md:text-lg text-base		md:font-normal	font-medium	 md:pt-24 pt-0	">
            INFO HUB
          </p>

          <p className="text-black md:text-4xl text-2xl		text-center	w-96	md:font-bold font-medium		py-4	">
            The latest news from Global Transport
          </p>
        </div>
        <div className="md:px-10 px-5 md:flex ">
          <div className="md:w-1/3 w-full 	bg-white md:mx-2 mx-0 shadow-md mb-5 md:mb-0">
            <div
              className="md:h-96 h-52	flex  justify-end items-end  p-8	w-full"
              style={{
                backgroundImage: `url(robert-bradbrook.jpg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            ></div>
            <div className="p-10">
              <p className="md:text-xl text-sm		 text-black	 md:font-medium font-normal		md:pb-4 pb-2">
                INDUSTRY NEWS
              </p>
              <p className="md:text-xl text-sm		 text-black	 md:font-medium font-normal	md:pb-4 pb-2">
                INSIGHTS & GUIDES
              </p>
              <p className="md:text-2xl text-lg		font-medium md:font-semibold		 text-red-600	pb-4 ">
                Planning to improve your financial health this tax year?
              </p>
              <p className="md:text-xl text-sm		 text-black	 font-medium	pb-4">
                19TH APRIL 2023
              </p>
              <p className="md:text-2xl text-sm		 text-black	pb-10">
                Here at Global Transport Services, we are all about solutions.
                We like to plan, prep, and organise. We make sure…
              </p>
              <div className="py-2">
                <button
                  type="button"
                  className="text-black md:text-2xl	text-base		"
                >
                  Read Article
                </button>
              </div>
            </div>
          </div>
          <div className="md:w-1/3 w-full 	bg-white md:mx-2 mx-0 shadow-md mb-5 md:mb-0">
            <div
              className="md:h-96 h-52	flex  justify-end items-end  p-8	w-full"
              style={{
                backgroundImage: `url(Hauliers-Waller.jpg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            ></div>
            <div className="p-10">
              <p className="md:text-xl text-sm		 text-black	 md:font-medium font-normal		md:pb-4 pb-2">
                INDUSTRY NEWS
              </p>

              <p className="md:text-2xl text-lg		font-medium md:font-semibold		 text-red-600	pb-4 ">
                Spring Budget brings good news for the transport sector
              </p>
              <p className="md:text-xl text-sm		 text-black	 font-medium	pb-4">
                18TH MARCH 2023
              </p>
              <p className="md:text-2xl text-sm		 text-black	pb-10">
                On Wednesday 15 March, Jeremy Hunt outlined his plans for the UK
                economy through the announcement of his Spring Budget.…
              </p>
              <div className="py-2">
                <button
                  type="button"
                  className="text-black md:text-2xl	text-base		"
                >
                  Read Article
                </button>
              </div>
            </div>
          </div>
          <div className="md:w-1/3 w-full 	bg-white md:mx-2 mx-0 shadow-md mb-5 md:mb-0">
            <div
              className="md:h-96 h-52	flex  justify-end items-end  p-8	w-full"
              style={{
                backgroundImage: `url(AdobeStock.jpeg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            ></div>
            <div className="p-10">
              <p className="md:text-xl text-sm		 text-black	 md:font-medium font-normal		md:pb-4 pb-2">
                INDUSTRY NEWS
              </p>

              <p className="md:text-2xl text-lg		font-medium md:font-semibold		 text-red-600	pb-4 ">
                Planning to improve your financial health this tax year?
              </p>
              <p className="md:text-xl text-sm		 text-black	 font-medium	pb-4">
                25TH JANUARY 2023
              </p>
              <p className="md:text-2xl text-sm		 text-black	pb-10">
                Time-critical Haulage & Express Logistics Services At Global
                Transport, we're known for delivering pallets when others can't
                - due to…
              </p>
              <div className="py-2">
                <button
                  type="button"
                  className="text-black md:text-2xl	text-base		"
                >
                  Read Article
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center pt-20 pb-16">
          <button
            type="button"
            className="text-white bg-red-700 font-medium 	md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-16	h-10 	md:w-72	w-48	 "
          >
            Browse All Our Posts
          </button>
        </div>
      </div>
    </section>
  );
}

export default InfoHub;
