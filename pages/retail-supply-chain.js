import React from "react";
import WeWorkWith from "@/components/we-work-with";
import GetInTouch from "@/components/get-in-touch";
import OurServices from "@/components/our-services";
import InfoHub from "@/components/info-hub";

function RetailSupplyChain() {
  return (
    <div className=" min-h-screen bg-white">
      <section
        className="md:h-96 h-auto bg-custom-bg"
        style={{
          backgroundImage: `url(hero-original.jpg)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="md:h-96 h-auto bg-custom-bg">
          <div className=" flex-col justify-center items-start ">
            <p className="text-white pt-10 md:pl-20 pl-0 text-center md:text-left">
              <a className="px-1  md:text-base text-xs">Home</a>|
              <a className="px-1  md:text-base text-xs font-medium		">
                Retali & Supply Chain
              </a>
            </p>
          </div>
          <div className="flex flex-col justify-center items-center md:p-0 p-8">
            <p className="text-white md:text-lg text-sm font-medium md:mt-10 mt-0">
              SECTORS
            </p>
            <p className="text-white md:text-5xl text-4xl	 text-center	md:font-bold font-medium  mb-5">
              Retail & Supply Chain
            </p>
            <p className="text-white md:text-xl text-base	 text-center md:w-1/2 md:mb-0 mb-5">
              Global Transport is trusted by a number of major retailers to
              deliver an efficient transport and logistics service, including
              time-critical support as and when required.
            </p>
          </div>
          <div className="flex justify-center items-center w-full h-full  md:hidden pb-10">
            <button
              type="button"
              className="text-white bg-red-700 font-medium md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
            >
              Make a Quick Enguiry
            </button>
          </div>
        </div>
      </section>
      <div className="md:flex justify-center items-center w-full h-full -mt-8 hidden">
        <button
          type="button"
          className="text-white bg-red-700 font-medium md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-72	w-52 "
        >
          Make a Quick Enguiry
        </button>
      </div>

      <section>
        <div className="grid md:grid-cols-2 grid-cols-1 md:h-screen ">
          <div className="flex flex-col justify-center md:h-full h-auto  md:pt-10 md:pl-10 md:pr-10 md:pb-10 pt-10 pl-10 pr-10 pb-0">
            <p className="text-black md:text-5xl text-2xl font-semibold	">
              Retail Haulage Services
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              At Waller Transport, we have the contacts and expertise to deliver
              a reliable logistics service to any retail or FMCG company.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              With our ability to offer next day, same day and time critical
              haulage solutions, we are used to working with industry leaders
              including Asda, Aldi, Amazon, Tesco, Wilko and Lidl. However, we
              are just as comfortable supporting smaller retailers who require a
              trustworthy partner to manage their transport needs and keep their
              supply chains moving.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              We understand that efficiency is everything to retail businesses,
              many of whom require deliveries at the weekend or overnight. Our
              unrivalled network of hauliers gives us the capability to
              accommodate time-critical work 24 hours a day, seven days a week –
              with our Liverpool team on hand around the clock to service the
              timely delivery of any load.
            </p>
          </div>
          <div className=" md:h-screen h-auto w-full ">
            <img
              className=" md:h-screen h-80 w-full md:pt-10 md:pr-10 md:pb-10 md:pl-10 pt-5 pr-10 pb-0 pl-10"
              src="/photo-15.jpeg"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="grid md:grid-cols-2 grid-cols-1 md:h-screen ">
          <div className=" md:h-screen h-auto w-full ">
            <img
              className=" md:h-screen h-80 w-full md:pt-10 md:pr-10 md:pb-10 md:pl-10 pt-5 pr-10 pb-0 pl-10"
              src="/Retail-Supply-Chain.jpg"
            />
          </div>

          <div className="flex flex-col justify-center md:h-full h-auto  md:pt-10 md:pl-10 md:pr-10 md:pb-10 pt-10 pl-10 pr-10 pb-0">
            <p className="text-black md:text-5xl text-2xl font-semibold	">
              An Unrivalled Network
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              The strength of our network in the north west of England makes us
              the perfect choice for any retailer requiring an accelerated
              haulage service. Our team has established strong relationships
              with thousands of hauliers across the UK, so retail customers can
              rest assured we will find a solution to even the most
              time-sensitive of haulage requirements.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              Providing a reliable alternative to pallet networks, we can access
              any type of vehicle, from 44-tonne articulated HGVs through to 7.5
              tonne box vans and long wheel base sprinter vans. This gives us
              the flexibility to service loads of any shape or size, with our
              team possessing the knowledge and expertise to identify the best
              vehicle for each and every job.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              You’ll also have the peace of mind of knowing that our hauliers
              will never leave your depot or loading area without picking up
              your loads.
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="grid md:grid-cols-2 grid-cols-1 md:h-screen ">
          <div className="flex flex-col justify-center md:h-full h-auto  md:pt-10 md:pl-10 md:pr-10 md:pb-10 pt-10 pl-10 pr-10 pb-0">
            <p className="text-black md:text-5xl text-2xl font-semibold	">
              Supporting Your Supply Chain
            </p>
            <p className="text-black md:text-2xl text-sm font-medium	md:py-5 py-3">
              Our prime location in the heart of{" "}
              <span className="text-red-700 md:text-2xl text-sm font-medium border-b border-red-700 pl-1 pr-1">
                Seaforth Docks
              </span>
              – home to the new Liverpool2 deep-water terminal – ensures the
              efficient onward transportation of goods across the UK’s road
              network, minimising disruptions to a retailer’s supply chain.
            </p>
            <p className="text-black md:text-2xl text-sm font-medium md:py-5 py-3">
              Providing an end-to-end solution for retail customers transporting
              loads to and from mainland{" "}
              <span className="text-red-700 md:text-2xl text-sm font-medium border-b border-red-700 pl-1 pr-1">
                {" "}
                Europe
              </span>
              , you can rely on Global Transport to look after all your haulage
              needs. Please get in touch to find out more about our specialist
              retail services.
            </p>
          </div>
          <div className=" md:h-screen h-auto w-full ">
            <img
              className=" md:h-screen h-80 w-full md:pt-10 md:pr-10 md:pb-10 md:pl-10 pt-5 pr-10 pb-0 pl-10"
              src="/Retail-Haulage-Services.jpg"
            />
          </div>
        </div>
      </section>

      <WeWorkWith />

      <GetInTouch />

      <OurServices />

      {/* <InfoHub /> */}
    </div>
  );
}

export default RetailSupplyChain;
