import React from "react";
import Image from "next/legacy/image";
import { AiFillLinkedin } from "react-icons/ai";
import { FaFacebookSquare } from "react-icons/fa";
import constant from "./constant";
import { useRouter } from "next/router";
import Link from "next/link";

const Footer = (props) => {
  const router = useRouter();
  const { constant } = props;
  return (
    <footer
      style={{
        background: "#0D0F21",
        backgroundSize: "50%",
        backgroundPosition: "bottom",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className=" md:mx-32 mx-0	"
        style={{
          backgroundImage: `url(truck_logo.jpg)`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
        c
      >
        <div className="md:py-48 md:p-0 p-10 bg-home-transparent w-full h-full  flex flex-col justify-center  items-center">
          <p className="text-white md:text-xl	text-sm	md:font-medium	">
            WE'VE GOT YOU COVERED
          </p>
          <p className="text-white md:text-4xl text-2xl	text-center	font-bold	my-4	">
            Interested in working together?
          </p>
          <p className="text-white md:text-xl	text-base	text-center md:font-medium	md:w-1/2 mb-10">
            Global Transport is always on hand to deliver your load. With many
            vehicles available across the UK and Europe, and at any time, we
            guarantee we will have the right logistics solution for you.
          </p>
          <div className="flex justify-center items-center">
            <button
              onClick={() => router.push("/contact")}
              type="button"
              className="text-black bg-white hover:bg-blue-900	hover:text-white font-medium md:text-2xl	text-base		 px-5 md:py-2.5 py-1 text-center md:h-14 h-10	md:w-60 w-44"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto w-full container p-4 sm:p-6 ">
        <div className="flex justify-center items-center my-5	">
          <img className="" src="/transportwebsite_logo.png" />
        </div>
        <div className="grid md:grid-cols-1 grid-cols-1 ">
          <div className="p-5 text-center md:text-left">
            <p className="  text-white md:text-2xl text-xl font-medium">
              OFFICE
            </p>
            <hr className="border-b-1  border-red-700 my-1.5" />
            <p className="text-white md:text-xl text-sm font-bold">Shitesi</p>
            <p className="text-white md:text-xl text-sm font-normal	">
              GLOBAL BEST TRANS
            </p>
            <p className="text-white md:text-xl text-sm font-bold	">NIPT</p>
            <p className="text-white md:text-xl text-sm font-normal	">
              M23107202R
            </p>
            <p className="text-white md:text-xl text-sm font-bold	">Adresa</p>
            <p className="text-white md:text-xl text-sm font-normal	">
              NJESIA ADMINISTATIVE BRADASHESH, FSHATI KUSARTH
            </p>
            <p className="text-white md:text-xl text-sm font-bold	">
              Qyteti/Shteti
            </p>
            <p className="text-white md:text-xl text-sm font-normal	">
              Elbasan, ALB
            </p>

            {/* <div className=" p-5 md:hidden block">
              <p className="text-white md:text-3xl text-lg		font-bold hover:border-b	 border-white	">
                0203 490 9290
              </p>
              <p className="text-white md:text-2xl text-sm hover:border-b	 border-white">
                0773 751 8194
              </p>
            </div> */}
          </div>
          {/* <div className="p-5 text-center md:text-left">
            <p className="  text-white md:text-lg text-xs	 font-medium">
              HULL OFFICE
            </p>
            <hr className="border-b-1  border-red-700 my-1.5" />
            <p className="text-white md:text-xl text-sm ">
              Unit D6A, Chamberlain
            </p>
            <p className="text-white md:text-xl text-sm">Business Centre,</p>
            <p className="text-white md:text-xl text-sm">Chamberlain Road,</p>
            <p className="text-white md:text-xl text-sm">Hull,</p>
            <p className="text-white md:text-xl text-sm">
              East Riding of Yorkshire,
            </p>
            <p className="text-white md:text-xl text-sm">HU8 8HL</p>

            <div className=" p-5 md:hidden block">
              <p className="text-white md:text-3xl text-lg		font-bold hover:border-b	 border-white">
                01482 291 880
              </p>
              <p className="text-white md:text-2xl text-sm hover:border-b	 border-white">
                hulltraffic@wallertransport.co.uk
              </p>
            </div>
          </div> */}
          {/* <div className="p-5 text-center md:text-left">
            <p className="  text-white md:text-lg text-xs	 font-medium">
              LIVERPOOL OFFICE
            </p>
            <hr className="border-b-1  border-red-700 my-1.5" />
            <p className="text-white md:text-xl text-sm ">Suite 1GA,</p>
            <p className="text-white md:text-xl text-sm">Burlington House,</p>
            <p className="text-white md:text-xl text-sm">Crosby Road North,</p>
            <p className="text-white md:text-xl text-sm">Liverpool,</p>
            <p className="text-white md:text-xl text-sm">L22 0LG</p>
            <div className=" p-5 md:hidden block">
              <p className="text-white md:text-3xl text-lg		font-bold hover:border-b	 border-white">
                0151 3636 717
              </p>
              <p className="text-white md:text-2xl text-sm hover:border-b	 border-white">
                liverpooltraffic@wallertransport.co.uk
              </p>
            </div>
          </div>
          <div className="p-5 text-center md:text-left">
            <p className="  text-white md:text-lg text-xs	 font-medium">
              EUROPE OFFICE
            </p>
            <hr className="border-b-1  border-red-700 my-1.5" />
            <p className="text-white md:text-xl text-sm ">
              Waller Transport Services Ltd,
            </p>
            <p className="text-white md:text-xl text-sm">Unit 1-2,</p>
            <p className="text-white md:text-xl text-sm">Brightwell Barns,</p>
            <p className="text-white md:text-xl text-sm">Ipswich</p>
            <p className="text-white md:text-xl text-sm">IP10 0BJ</p>
            <div className=" p-5 md:hidden block">
              <p className="text-white md:text-3xl text-lg		font-bold hover:border-b	 border-white">
                0151 3636 717
              </p>
              <p className="text-white md:text-2xl text-sm hover:border-b	 border-white">
                liverpooltraffic@wallertransport.co.uk
              </p>
            </div>
          </div> */}
        </div>

        {/* <div className=" md:grid-cols-2  grid-cols-1 md:grid hidden"> */}
        {/* <div className=" p-5">
            <p className="text-white text-3xl	font-bold hover:border-b	 border-white	">
              0203 490 9290
            </p>
            <p className="text-white hover:border-b	 border-white">
              0773 751 8194
            </p>
          </div> */}
        {/* <div className=" p-5">
            <p className="text-white text-3xl	font-bold hover:border-b	 border-white">
              01482 291 880
            </p>
            <p className="text-white hover:border-b	 border-white">
              hulltraffic@wallertransport.co.uk
            </p>
          </div> */}
        {/* <div className=" p-5">
            <p className="text-white text-3xl	font-bold hover:border-b	 border-white">
              0151 3636 717
            </p>
            <p className="text-white hover:border-b	 border-white">
              liverpooltraffic@wallertransport.co.uk
            </p>
          </div>
          <div className=" p-5">
            <p className="text-white text-3xl	font-bold hover:border-b border-white">
              03330 095277
            </p>
            <p className="text-white hover:border-b	 border-white">
              europeantraffic@wallertransport.co.uk
            </p>
          </div> */}
        {/* </div> */}

        <hr className="my-6 border-red-700 sm:mx-auto dark:border-red-700 lg:my-8" />
        <div className="flex justify-between">
          <div className="flex">
            {/* <div className="px-5">
              <img className="md:h-20 h-10	md:w-20 w-16	" src="/logo.png" />
            </div> */}
            <div className=" flex-col justify-center items-start md:flex hidden">
              <p className="text-white">
                <Link href={'/home'} className="px-1 hover:border-b border-white">Home</Link>|
                <Link href={'/home#services'} className="px-1 hover:border-b border-white">Our Services</Link>
                {/* |<a className="px-1 hover:border-b border-white"> Sectors</a> */}
                {/* <a className="px-1 hover:border-b border-white">
                  About Waller Transport
                </a> */}
                {/* |<a className="px-1 hover:border-b border-white"> Info Hub</a>| */}
                <Link href={'/contact'} className="px-1 hover:border-b border-white"> Contact Us</Link>|
                {/* <a className="px-1 hover:border-b border-white">
                  {" "}
                  Privacy Policy
                </a> */}
              </p>
              <span className="text-sm text-white sm:text-center ">
                © 2023-All rights Transport Service
              </span>
              {/* reserved-Waller */}
            </div>
          </div>
          <div className="flex  space-x-6 sm:justify-end  ">
            <a href="#" className="text-white">
              <FaFacebookSquare className="md:w-10 w-7 md:h-10 h-7" />
              <span className="sr-only">Facebook page</span>
            </a>

            <a href="#" className="text-white">
              <svg
                className="md:w-10 w-7 md:h-10 h-7"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
              <span className="sr-only">Twitter page</span>
            </a>
            <a href="#" className="text-white ">
              <AiFillLinkedin className="md:w-10 w-7 md:h-10 h-7" />
              <span className="sr-only">Linkedin page</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
