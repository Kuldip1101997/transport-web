import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader

import React, { useEffect, useState } from "react";
import { Api } from "@/services/service";
import { useRouter } from "next/router";
import moment from "moment/moment";
import InfoHub from "@/components/info-hub";
import SectorSolutions from "@/components/sector-solutions";
import OurServices from "@/components/our-services";

export default function Home(props) {
  const router = useRouter();
  useEffect(() => {
    // if (typeof window !== "undefined") {
    //   setReady(true);
    // }
  }, []);

  return (
    <>
      <div className=" min-h-screen bg-white  ">
        <div
          style={{
            backgroundImage: `url(truck_logo.jpg)`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
          className="h-[40vh] md:h-screen"
        >
          <div className=" bg-home-transparent w-full h-full flex items-center justify-center ">
            <div
              className="grid md:grid-cols-2 grid-cols-1 md:h-screen h-auto  "
              // style={{
              //   background: "linear-gradient(to right,#9b2345 0%,#0f0d1c 100%)",
              // }}
            >
              <div className="flex flex-col justify-center items-center h-full  p-8  ">
                <p className="text-white md:text-7xl text-xl font-bold ">
                  Global Transport Experts
                </p>
                {/* <p className="text-white md:text-2xl	text-md	font-medium	py-5">
                We are a solution-focused logistics provider that understands
                how value, reliability, efficiency and relationships can enhance
                your business.
              </p> */}
                <div className="flex md:justify-start justify-center w-full">
                  <button
                    onClick={() => router.push("/contact")}
                    type="button"
                    className="text-white bg-red-700 font-medium md:text-2xl	text-md	 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-52	w-36 mt-6 md:mt-10"
                  >
                    Get in Touch
                  </button>
                </div>
              </div>
              {/* <div className=" flex-col justify-end items-end p-8 md:flex hidden">
                <img className="h-20	w-20	" src="/logo.png" />
              </div> */}
            </div>
          </div>
        </div>

        {/* <div className="flex justify-center items-center w-full h-full">
          <button
            onClick={() => router.push("ticket-booking")}
            type="button"
            className="text-black bg-white-700 font-medium text-2xl	border-2	border-red-500		 px-5 py-2.5 text-center h-14	w-52	 "
          >
            Our Services
          </button>
          <button
            onClick={() => router.push("ticket-booking")}
            type="button"
            className="text-black bg-white-700 font-medium text-2xl	border-2	border-red-500		 px-5 py-2.5 text-center h-14	w-52	 "
          >
            Sector Solutions
          </button>
        </div> */}

        {/* <div className="grid md:grid-cols-2 grid-cols-1 h-screen ">
          <div className=" md:h-screen h-auto w-full">
            <img className=" md:h-screen h-80 w-full" src="/logo_image.png" />
          </div>
          <div className="flex flex-col justify-center md:h-full h-auto  p-8">
            <p className="text-red-600 md:text-2xl text-lg		 md:font-normal	font-semibold		">
              WHY WALLER TRANSPORT?
            </p>
            <p className="text-black md:text-6xl text-2xl	md:font-normal	 font-bold		">
              Real people delivering real solutions
            </p>
            <p className="text-black md:text-2xl text-sm				font-medium	md:py-5 py-3">
              We can draw on our network, heritage and decades of industry
              experience to move a load from anywhere to anywhere in Europe. Our
              team leaves no stone unturned when it comes to finding logistics
              solutions for our customers.
            </p>
            <div className="flex justify-start w-full">
              <button
                type="button"
                className="text-white bg-red-700 font-medium md:text-2xl	text-md		 px-5 md:py-2.5 py-1 text-center  md:h-14 h-10	md:w-52	w-36  "
              >
                About Waller
              </button>
            </div>
          </div>
        </div> */}

        {/* <OurServices /> */}

        <SectorSolutions />

        <section>
          <div className="md:h-screen h-auto">
            <div
              className="h-[40vh] md:h-screen w-full object-cover object-bottom"
              style={{
                backgroundImage: `url(transportBackground.jpg)`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "bottom",
              }}
            >
              <div className=" bg-home-transparent w-full h-[40vh] md:h-screen">
                <div className="grid md:grid-cols-2 grid-cols-1  md:p-5 p-8 h-full w-full"></div>
              </div>
            </div>
          </div>
        </section>

        <section id="about">
          {/* className="md:min-h-[90vh]" */}
          {/* <div className="h-auto bg-white">
            <div className="flex flex-col justify-center items-center text-center h-full  md:px-8 px-0">
              <p className="text-black md:text-5xl text-2xl	md:font-bold	font-medium		md:py-5 py-2">
                How do we do it?
              </p>
              <p className="text-black md:text-2xl text-base		pb-10 md:font-medium	font-normal		">
                We provide a complete logistics service covering the whole of
                the{" "}
                <span className=" text-red-600 md:text-2xl text-base	md:font-medium		font-normal	">
                  UK and Europe
                </span>{" "}
                . A service that is founded on fairness and integrity – both for
                our customers and our hauliers.{" "}
              </p>
              <p className="text-black md:text-2xl text-base">
                Whatever your load, wherever and whenever you need it
                delivering, our team has the knowledge and experience to
                recommend the very best logistics solution. The depth of our
                resource, history, network and relationships cannot be matched.{" "}
              </p>
            </div>
          </div> */}

          <div className="bg-white h-full">
            {/* className=" md:mx-32 mx-0 md:min-h-[90vh]" */}
            <div className="py-20 md:p-0 p-10  w-full md:min-h-[90vh]  flex flex-col justify-center  items-center">
              <p className="text-red-600  md:text-4xl text-2xl	text-center	font-bold	my-4 capitalize">
                ABOUT US
              </p>
              <p className="text-black md:text-xl	text-base	text-center md:font-normal	md:w-1/2 mb-5">
                GlobalBest Trans is a leading global transport company based in{" "}
                <span className=" text-red-600">UK and Europe</span>,
                specializing in the efficient delivery of large goods across the
                continent. With a deep understanding of the transport industry,
                GlobalBest Trans has established itself as a reliable provider
                of logistics solutions.
              </p>

              <p className="text-black md:text-xl	text-base	text-center md:font-normal	md:w-1/2 mb-5">
                Customer satisfaction is a top priority for GlobalBest Trans,
                which is achieved through open communication, transparency, and
                personalized support. The dedicated customer service team is
                available 24/7 to address inquiries and provide real-time
                updates, ensuring a seamless transportation experience.
              </p>
            </div>
          </div>
        </section>

        {/* <section className="pb-10">
          <div className="flex flex-col justify-center items-center md:pt-28	pt-10">
            <p className="text-black md:text-5xl text-2xl			 font-semibold 		">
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
            <div className="grid md:grid-cols-2  grid-cols-1 p-10">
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
                  rich heritage in logistics, you can always rely on us to
                  deliver an honest, efficient and fair service. We truly
                  believe we have created a company that anybody would want to
                  work with.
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
            </div>
          </div>
        </section> */}

        {/* <InfoHub /> */}
      </div>
    </>
  );
}
