import Image from "next/legacy/image";
// import constant from "./constant";

const Produced = (props) => {
  const { constant } = props;
  return (
    <div className="bg-white md:pb-10 py-5">
      {/* <p className="text-black md:text-6xl text-lg text-center font-bold mx-10">
        PRODUCED BY
      </p> */}
      <p className="text-black md:text-6xl text-lg text-center font-bold mx-10">
        {constant?.associationtitle}
      </p>
      <div className=" px-10 md:px-60 grid grid-cols-2 items-center justify-center">
        {constant?.association?.map((img) => (
          <div key={img} className="flex justify-center">
            <div className="md:w-96 relative ml-0 w-32 md:h-60 h-12  md:m-10 m-1 text-center ">
              <Image
                alt=""
                src={img}
                layout="fill"
                objectFit="contain"
                className="animate-fadeIn"
              />
            </div>
          </div>
        ))}
      </div>

      {/* <div className="flex justify-center">
        <div className="w-56 relative ml-0   md:h-32 h-5  md:m-10 m-1 ">
          <Image
                         alt=''
            src={"/associatewith.png"}
            layout="fill"
            objectFit="contain"
            className="animate-fadeIn"
          />
        </div>
      </div> */}
    </div>
  );
};

export default Produced;
