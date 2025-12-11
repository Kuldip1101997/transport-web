import GetInTouch from "@/components/get-in-touch";
import InfoHub from "@/components/info-hub";
import React from "react";

function ReturnLoads() {
  return (
    <div className=" min-h-screen bg-white">
      <section
        className="md:h-96 h-auto bg-custom-bg"
        style={{
          backgroundImage: `url(Return-Loads-logo.jpg)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="md:h-96 h-auto bg-custom-bg">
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
                Return Loads
              </a>
            </p>
          </div>
          <div className="flex flex-col justify-center items-center md:p-0 p-8">
            <p className="text-white md:text-5xl text-4xl text-center md:font-bold font-medium pt-20 mb-5">
              Return Loads
            </p>
            <p className="text-white md:text-xl text-base	 text-center md:w-1/2 md:mb-0 mb-5">
              Waller Transport pioneered the return loads haulage model, which
              delivers tangible benefits for businesses, hauliers and the
              environment.
            </p>
          </div>
        </div>
      </section>
      <div className="md:flex justify-center items-center w-full h-full -mt-8 hidden ">
        <button
          type="button"
          className="text-black bg-white font-medium md:text-2xl border-y-2	border-l-2	border-r-2 	 border-red-700 text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
        >
          Our Background
        </button>
        <button
          type="button"
          className="text-black bg-white font-medium md:text-2xl border-y-2 border-r-2  border-red-700	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
        >
          How We Do It
        </button>
        <button
          type="button"
          className="text-black bg-white font-medium md:text-2xl border-y-2 border-r-2  border-red-700	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
        >
          The Benefits
        </button>
        <button
          type="button"
          className="text-black bg-white font-medium md:text-2xl border-y-2 border-r-2  border-red-700	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
        >
          Quick Enquiry
        </button>
      </div>

      <section>
        <div className="grid md:grid-cols-2 grid-cols-1">
          <div className="flex flex-col justify-center md:h-full h-auto  p-10">
            <p className="text-black md:text-5xl text-xl	 font-medium">
              Pioneering the Return Loads Model
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              Global Transport Services was founded in 1966 by Adam Global. A
              lot has changed since then, but one thing that’s stood the test of
              time is our pioneering belief that the most efficient haulage
              service should be run on a return loads basis.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-0">
              Our forward-thinking approach revolutionised the way hauliers
              operate, resulting in a dedicated service that puts reliability,
              efficiency and the individual needs of our customers above all
              else. This commitment to providing a simple, hassle-free haulage
              service remains one of our core principles.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-0">
              By utilising both legs of the journey and offering one-way haulage
              costs, our customers are able to benefit from a dynamic,
              cost-effective transport solution.
            </p>
            <div className="grid md:grid-cols-2 md:gap-10 gap-0 grid-cols-1">
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Full UK coverage
                </p>
                <hr className="md:border-b-2 border-b-1 border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Established 1966
                </p>
                <hr className="md:border-b-2 border-b-1 border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Dedicated vehicle tracking
                </p>
                <hr className="md:border-b-2 border-b-1 border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Over 10,000 full loads delivered every year
                </p>
                <hr className="md:border-b-2 border-b-1 border-gray-200 my-1.5" />
              </div>
              <div>
                <p className="text-black md:text-xl text-base py-5">
                  Fast and efficient haulage service
                </p>
                <hr className="md:border-b-2 border-b-1 border-gray-200 my-1.5" />
              </div>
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
              How Do We Do It?
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              Our road freight specialists will take the time to understand your
              specific business needs and will use their knowledge, skills and
              experience to recommend the very best logistics solution. We’ll
              then match your load to one of the vehicles in our extensive UK
              network, ensuring a fast, safe and efficient service.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              Never lost for a lorry, we’re able to make collections and
              deliveries anytime, anywhere. And for extra peace of mind, we’ll
              track your consignment throughout its journey and provide regular
              updates, so you’ll know we’ve got you covered.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              Our honesty, passion and attention to detail has enabled us to
              forge many long-lasting relationships over the years, with
              customers, partners and suppliers. As a family-run business, we
              understand the importance of fairness and integrity in creating a
              company people want to work with.
            </p>
          </div>
        </div>
      </section>

      {/* <section className="md:min-h-fit h-auto">
        <div className="md:px-10 px-3 md:flex ">
          <div className="md:w-1/3	 hover:border-4 hover:border-red-700">
            <div
              className="md:h-96	h-64 flex flex-col justify-start items-start  p-10	w-full m-5 mb-20"
              style={{
                backgroundImage: `url(Logistics-scaled.jpg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <p className="text-white md:text-3xl text-xl	md:font-bold	font-medium	">
                For your business
              </p>
              <p className="text-white text-xl	">
                Return loads come at competitive rates. If a return load is
                available, it will often be the most cost-efficient solution for
                transporting your goods.
              </p>
            </div>
          </div>
          <div className="md:w-1/3	bg-white hover:border-4 hover:border-red-700">
            <div
              className="md:h-96	h-64	flex  justify-end items-end  p-8	w-full"
              style={{
                backgroundImage: `url(Transport-Services.jpg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <p className="text-white md:text-3xl text-xl	md:font-bold	font-medium	">
                European Haulage & Fieight Service
              </p>
            </div>
          </div>
          <div className="md:w-1/3	bg-white hover:border-4 hover:border-red-700">
            <div
              className="md:h-96	h-64	flex  justify-end items-end  p-8	w-full"
              style={{
                backgroundImage: `url(time-critical.jpg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            >
              <p className="text-white md:text-3xl text-xl	md:font-bold	font-medium	">
                European Haulage & Fieight Service
              </p>
            </div>
          </div>
        </div>
      </section> */}

      <GetInTouch />

      {/* <InfoHub /> */}
    </div>
  );
}

export default ReturnLoads;
