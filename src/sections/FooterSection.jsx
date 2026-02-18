import { useMediaQuery } from "react-responsive";

const FooterSection = () => {
  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  return (
    <section className="footer-section">
      <img
        src="/images/footer-dip.png"
        alt=""
        className="w-full object-cover -translate-y-1"
      />

      <div className="2xl:h-[110dvh] relative md:pt-[20vh] pt-[10vh]">
        <div className="overflow-hidden z-10">
          <h1 className="general-title text-center text-milk py-5">
            #EATREAL
          </h1>
        </div>

        {isMobile ? (
          <img
            src="/images/footer-drink.png"
            className="absolute top-0 object-contain"
          />
        ) : (
          <video
            src="/videos/splash.mp4"
            autoPlay
            playsInline
            muted
            className="absolute top-0 object-contain mix-blend-lighten"
          />
        )}

        <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5">
          <div className="social-btn">
            <img src="./images/yt.svg" alt="" />
          </div>
          <div className="social-btn">
            <img src="./images/insta.svg" alt="" />
          </div>
          <div className="social-btn">
            <img src="./images/tiktok.svg" alt="" />
          </div>
        </div>

        <div className="mt-40 md:px-10 px-5 flex gap-10 md:flex-row flex-col justify-between text-milk font-paragraph md:text-lg font-medium">
          <div className="flex md:gap-16 gap-5 md:flex-row flex-col">
            <div>
              <p>NutriDry Varieties</p>
            </div>
            <div>
              <p>Farmers Program</p>
              <p>Bulk Orders</p>
              <p>Nutrition Info</p>
            </div>
            <div>
              <p>Company</p>
              <p>Contact</p>
              <p>Our Mission</p>
            </div>
          </div>

          <div className="flex-1 md:max-w-lg">
            <p>
              Get updates on new fruit varieties, farmer stories, and 
              exclusive access to seasonal harvests.
            </p>
            <div className="flex justify-between items-center border-b border-[#D9D9D9] py-5 md:mt-10">
              {/* The input field and arrow icon for newsletter signup. */}{" "}
              {/* A
          border at the bottom for a clean, modern look. */}
              {/* <input
                type="email"
                placeholder="Enter your email"
                className="w-full placeholder:font-sans placeholder:text-[#999999] bg-transparent outline-none"
              />
              <img src="/images/arrow.svg" alt="arrow" /> */}
            </div>
          </div>
        </div>

        {/* <div className="copyright-box flex md:flex-row flex-col items-center justify-between gap-4 mt-20 px-5 md:px-10">
          <p>Copyright © 2025 NutriDry - All Rights Reserved</p>
          <div className="flex items-center gap-7">
            <p>Privacy Policy</p>
            <p>Terms of Service</p>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default FooterSection;
