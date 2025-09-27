import React from "react";
import logo from "../assets/imgi_38_1746543608983.jpg";
import myVideo from "../assets/DEFINING CLASS since 1886_.mp4";

const VideoRecom = () => {
  return (
    <div className="min-h-screen px-5 md:px-10 lg:px-16 py-20">
      <div className="max-w-[1200px] mx-auto">
        {/* card 1 */}
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-16 mb-16">
          {/* Text */}
          <div className="flex flex-col gap-5 w-full lg:w-1/2">
            <h1 className="font-light text-3xl md:text-4xl lg:text-5xl font-custom">
              DEFINING CLASS since 1886.
            </h1>
            <p className="mb-5">
              A lot has changed since the invention of the automobile in 1886.
              With each decade, we have been able to further develop the
              technology that began with us - and still do today. This is how a
              car became more than a car.
            </p>
            <div>
              <button className="px-6 py-3 bg-[#0078D6] text-white font-semibold shadow-md hover:bg-[#014982] transition">
                Learn More
              </button>
            </div>
          </div>
          {/* Video */}
          <div className="w-full lg:w-1/2">
            <video
              src={myVideo}
              className="w-full h-auto rounded-md"
              playsInline
              controls
            ></video>
          </div>
        </div>

        {/* card 2 */}
        <div className="flex flex-wrap lg:flex-nowrap lg:flex-row-reverse items-center justify-center gap-16">
          
          {/* Text */}
          <div className="flex flex-col gap-5 w-full lg:w-1/2">
            <h1 className="font-light text-3xl md:text-4xl lg:text-5xl font-custom">
              History and brand world.
            </h1>
            <p className="mb-5">
              The Mercedes star is more than just a logo. Mercedes-Benz stands
              for exciting experiences based on timeless design, cutting-edge
              technology and attention to detail.
            </p>
           <div>
             <button className="px-6 py-3 bg-[#0078D6] text-white font-semibold shadow-md hover:bg-[#014982] transition">
              Learn More
            </button>
           </div>
          </div>

          {/* Image */}
          <div className="w-full lg:w-1/2">
            <img src={logo} alt="" className="w-full h-auto rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoRecom;
