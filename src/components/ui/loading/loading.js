"use client";
import Image from "next/image";

const Loading = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-100 bg-opacity-30 pointer-events-none z-50">
      <Image
        className="object-contain block"
        src={"/assets/gif/mobLoading.gif"}
        alt="Loading animation for mobile view"
        decoding="async"
        width={40}
        height={40}
        unoptimized 
      />
    </div>
  );
};

export default Loading;
