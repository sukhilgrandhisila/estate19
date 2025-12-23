const AboutSection = () => {
  return (
    <section className="bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-24">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">


          <div className="lg:col-span-1">
            <p className="text-purple-600 font-semibold mb-4">
              — About Us
            </p>

            <h2 className="text-4xl sm:text-5xl font-serif leading-tight">
              Lilypad is the only Real Estate Investment tool you need for your
              business
            </h2>
          </div>


          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-12">
            {/* Feature 1 */}
            <div className="flex gap-5 items-start">
              <img src="/icon1.png" className="w-12 sm:w-14 md:w-16 lg:w-20 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Become a Data-Driven Investor
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Lilypads is the cloud-based real estate investment platform
                  that helps you make data-driven decisions.
                </p>
              </div>
            </div>


            <div className="flex gap-5 items-start">
              <img src="/icon2.png" className="w-12 sm:w-14 md:w-16 lg:w-20 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Smarter Decisions
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Streamline your investment process and collaborate better.
                </p>
              </div>
            </div>
          </div>
        </div>


        <div className="my-20 border-t" />


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">


          <div className="flex gap-5 items-start p-8
             ">
            <img src="/icon3.png" className="w-12 sm:w-14 md:w-16 lg:w-20 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg mb-2">
                Manager Due Diligence
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Evaluate managers using traditional risk metrics.
              </p>
            </div>
          </div>


          <div className="flex gap-5 items-start p-8
            ">
            <img src="/icon4.png" className="w-12 sm:w-14 md:w-16 lg:w-20 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg mb-2">
                Optimize Asset Allocation
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Understand risk drivers and optimize portfolios.
              </p>
            </div>
          </div>


          <div className="flex gap-5 items-start p-8
            ">
            <img src="/icon5.png" className="w-12 sm:w-14 md:w-16 lg:w-20 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-lg mb-2">
                Our Subscribers
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Serving banks, pension funds, and investment managers.
              </p>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
};

export default AboutSection;
