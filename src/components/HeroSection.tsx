const HeroSection = () => {
  return (
    <section className="w-full lg:bg-gradient-to-r from-white via-purple-50 to-purple-600 px-8 xl:px-12 md:pt-42 pt-24 pb-16 overflow-hidden">


        <div className="flex flex-col lg:flex-row">

          <div className="xl:w-[40%] h-fit">
            <p className="text-purple-600 font-semibold mb-3">
              — Welcome to the
            </p>

            <h1 className="text-3xl sm:text-6xl xl:text-7xl font-serif leading-tight">
              Unprecedented <br />
              Era of{" "}
              <span className="text-purple-700">
                Real Estate <br /> Investing
              </span>
            </h1>

            <p className="mt-8 text-sm md:text-xl font-light md:font-normal text-gray-600 max-w-xl leading-relaxed">
              Lilypads uses sophisticated technologies for data-driven
              decisions in investing, managing and funding commercial real
              estate assets.
            </p>

            <button className="mt-6 md:px-8 md:py-4 px-4 py-2 bg-purple-700 text-white rounded-lg text-lg font-medium hover:bg-purple-800 transition">
              Start Investing Now →
            </button>

            <div className="my-14 flex flex-row justify-around items-center gap-4 gap-y-8">
              {[
                ["658+", "Properties Registered"],
                ["685+", "Deals Cracked"],
                ["255+", "Deal Investors"],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col items-center">
                  <p className="text-2xl font-bold text-purple-700">
                    {value}
                  </p>
                  <p className="text-sm md:text-xl text-gray-500 mt-1 text-center">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:w-[60%] w-full py-4 px-20 lg:p-0 flex flex-row justify-center gap-2 h-fit">
            <img
              src="/image1.png"
              className="w-[260px] h-60 md:h-120 md:w-[300px] sm:w-[270px] lg:w-[280px] xl:w-[370px] lg:h-160 xl:h-180 drop-shadow-2xl"
            />
        
            <img
              src="/image2.png"
              className="w-[180px] h-60 md:h-120 md:w-[300px] sm:w-[180px] lg:w-[220px] xl:w-[300px] lg:h-160 xl:h-180 drop-shadow-2xl"
            />
          </div>

        </div>
    </section>
  );
};

export default HeroSection;
