import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-white">
      <div className="text-center mb-8">
        <h1 className="text-[72px] leading-0 text-[#E1251B]">
          Lorem Ipsum
        </h1>
      
      </div>
      <p className="text-[22px]  text-black leading-0 mb-[30px] mt-[50px]">
          Lorem ipsum dolor sit amet,
        </p>
      <div className="text-[16px] leading-[22px] text-black tracking-0 text-center">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </div>
    </div>
  );
}
