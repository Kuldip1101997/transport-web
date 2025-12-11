import React from "react";

function SectorSolutions() {
  return (
    <section
      id="services"
      className="bg-white h-full md:py-24 py-10 md:pl-0 pl-5 pr-5"
    >
      <div className="flex flex-col justify-center items-center h-4/6	 p-8">
        {/* <p className=" text-red-600 md:text-lg text-sm md:font-normal font-medium	 pt-7	">
          SECTOR SOLUTIONS
        </p> */}
        <p className="text-red-600 md:text-4xl text-center text-2xl	md:font-bold font-semibold py-4 uppercase">
          Services
        </p>
        <p className="text-black md:text-xl text-base	font-normal	md:w-1/2 text-center pb-7">
          The Global Transport Team has a strong relationships with clients in
          different sectors across Europe. We specialize in transporting
          goods/product across Europe.
        </p>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 text-center">
        <div className="bg-white 	hover:shadow-2xl flex">
          <div className="grid grid-cols-4">
            <div className=" flex py-5  justify-center items-center">
              <img
                className="md:h-auto md:w-auto rounded-full hover:border-4 hover:border-red-700"
                src="/photo-1.jpeg"
              />
            </div>
            <div className="col-span-3">
              <p className=" text-red-600 md:text-3xl text-lg	font-semibold	md:py-5">
                Retail & Supply Chain
              </p>
              <p className=" text-black md:text-xl	text-base	font-normal pb-5 md:pl-0 pl-3">
                We specialise in keeping supply chains moving for market-leading
                retailers and FMCG companies.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white 	hover:shadow-2xl flex">
          <div className="grid grid-cols-4">
            <div className="w-full flex py-5 justify-center items-center">
              <img
                className="md:h-auto md:w-auto  rounded-full hover:border-4 hover:border-red-700"
                src="/Timber-Haulier.jpg"
              />
            </div>

            <div className="col-span-3">
              <p className=" text-red-600 md:text-3xl text-lg	font-semibold	md:py-5">
                Timber Haulage
              </p>
              <p className=" text-black md:text-xl text-base	font-normal pb-5 md:pl-0 pl-3">
                A number of timber merchants and importers rely on us to deliver
                an efficient transport solution.
              </p>
            </div>
          </div>
        </div>
        {/* <div className="bg-white 	hover:shadow-2xl flex">
          <div className="md:p-10  p-4 w-96 flex py-5  justify-center items-center">
            <img
              className="md:h-auto md:w-auto h-24 w-24 rounded-full hover:border-4 hover:border-red-700"
              src="/Raw-Materials.jpg"
            />
          </div>

          <div>
            <p className=" text-red-600 md:text-3xl text-lg		 font-semibold	md:py-5 py-2	">
              Raw Materials
            </p>
            <p className=" text-black md:text-xl	text-base		font-normal pb-5	">
              We have the network end expertise to transport raw materials
              across the UK and Europe.
            </p>
          </div>
        </div> */}
        {/* <div className="bg-white 	hover:shadow-2xl flex">
          <div className="md:p-10  p-4 w-96 flex py-5  justify-center items-center">
            <img
              className="md:h-auto md:w-auto h-24 w-24 rounded-full hover:border-4 hover:border-red-700"
              src="/Waste-Transport.jpg"
            />
          </div>

          <div>
            <p className=" text-red-600 md:text-3xl text-lg		 font-semibold	md:py-5 py-2">
              Waste Haulage
            </p>
            <p className=" text-black md:text-xl	text-base		font-normal pb-5	">
              Our specialist team provides first-class support to the waste
              management and recycling sectors.
            </p>
          </div>
        </div> */}
        <div className="bg-white hover:shadow-2xl flex">
          <div className="grid grid-cols-4">
            <div className="w-full flex py-5 justify-center items-center">
              <img
                className="md:h-auto md:w-auto rounded-full hover:border-4 hover:border-red-700"
                src="/Steel-Transport.jpg"
              />
            </div>

            <div className="col-span-3">
              <p className=" text-red-600 md:text-3xl text-lg	font-semibold	md:py-5">
                Steel Haulage
              </p>
              <p className=" text-black md:text-xl	text-base	font-normal pb-5 md:pl-0 pl-3">
                Global Transport has access to a fleet of vehicles designed for
                the safe transport of any steel product.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white hover:shadow-2xl flex">
          <div className="grid grid-cols-4">
            <div className="w-full flex py-5  justify-center items-center">
              <img
                className="md:h-auto md:w-auto  rounded-full hover:border-4 hover:border-red-700"
                src="/photo.jpeg"
              />
            </div>

            <div className="col-span-3">
              <p className=" text-red-600 md:text-3xl text-lg	font-semibold	md:py-5">
                Exhibitions & Events
              </p>
              <p className=" text-black md:text-xl text-base font-normal pb-5 md:pl-0 pl-3">
                Whether you’re an event organiser or exhibitor, let Waller take
                the headache out of haulage.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="flex justify-center items-center pb-10	">
        <button
          type="button"
          className="text-white bg-red-700 font-medium 	md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-16	h-10 	md:w-56	w-44	 "
        >
          View All Services
        </button>
      </div> */}
    </section>
  );
}

export default SectorSolutions;
