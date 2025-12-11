import Image from "next/image";
import { AiOutlinePlusCircle, AiOutlineCloseCircle } from "react-icons/ai";
import { useEffect, useState, createContext } from "react";

const faq = [
  {
    title: "FESTIVAL INFORMATION",
    expand: false,
    desc: [
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
    ],
  },
  {
    title: "TICKETS & WRISTBANDS",
    expand: false,
    desc: [
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
    ],
  },
  {
    title: "SKY TERRACE TABLE PACKAGES",
    expand: false,
    desc: [
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
      {
        q: "What are the festival dates?",
        a: "The festival begins on 28th June and will run into the early morning of 1st July 2023.",
      },
    ],
  },
];

export default function Faqs() {
  const [faqData, setFaqData] = useState(faq);
  return (
    <>
      {/* md:pt-44 */}
      <div className=" min-h-screen bg-white py-5 ">
        <div>
          <p className="text-black md:text-6xl text-lg text-center font-bold">
            FAQs
          </p>
        </div>

        <div className="flex flex-col items-center p-2">
          {faqData.map((item) => (
            <div className="bg-gray-100 md:w-1/2 w-full mt-5 rounded-md">
              <div className="flex justify-between items-center ">
                <h1
                  className="text-black md:text-xl text-lg  font-bold m-5 "
                  onClick={() => {
                    item.expand = !item.expand;
                    setFaqData([...faqData]);
                  }}
                >
                  {item?.title}
                </h1>
                {item.expand ? (
                  <AiOutlineCloseCircle
                    className="text-black text-3xl mr-5"
                    onClick={() => {
                      item.expand = !item.expand;
                      setFaqData([...faqData]);
                    }}
                  ></AiOutlineCloseCircle>
                ) : (
                  <AiOutlinePlusCircle
                    className="text-black text-3xl mr-5"
                    onClick={() => {
                      item.expand = !item.expand;
                      setFaqData([...faqData]);
                    }}
                  ></AiOutlinePlusCircle>
                )}
              </div>

              {item.expand && (
                <div>
                  {item?.desc.map((que) => (
                    <div className="m-10">
                      <h3 className="text-black md:text-lg text-md text-bold">
                        {que?.q}
                      </h3>
                      <p className="text-black md:text-md text-sm ">{que?.a}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
