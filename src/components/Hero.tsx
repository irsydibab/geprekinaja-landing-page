import { FaFire, FaShoppingCart, FaStar } from "react-icons/fa";
import heroImage from "../assets/images/ayam-geprek.png";

function Hero() {
  return (
    <section
      id="home"
      className=" relative mx-auto flex flex-col-reverse items-center gap-gutter overflow-hidden px-margin-mobile pt-8 pb-section-gap-sm md:flex-row md:px-margin-desktop md:pt-10 md:pb-section-gap-lg"
    >
      <div className="z-10 flex flex-1 flex-col gap-6">
        <div className="flex w-max items-center gap-2 rounded-full bg-error-container px-3 py-1 text-sm font-semibold text-on-error-container">
          <FaFire />
          <span>100% Pedas Asli</span>
        </div>

        <h1 className="font-display text-5xl font-extrabold leading-tight text-on-surface">
          Ayam Geprek Pedas, <span className="text-primary">Crispy</span>, dan
          Bikin Nagih!
        </h1>

        <p className="max-w-md text-on-surface-variant">
          Nikmati ayam geprek dengan sambal fresh dan level pedas favoritmu.
          Dibuat langsung saat kamu pesan.
        </p>

        <div className="mt-2 flex flex-col gap-4 sm:flex-row">
          <a
            href="#order"
            className="flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-on-primary shadow-md transition hover:-translate-y-1 hover:shadow-lg"
          >
            <FaShoppingCart />
            <span>Pesan Sekarang</span>
          </a>

          <a
            href="#menu"
            className="flex items-center justify-center rounded-full border-2 border-outline-variant px-8 py-4 transition hover:-translate-y-1 hover:shadow-lg"
          >
            Lihat Menu
          </a>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center">
        <div className="absolute inset-0 scale-90 rounded-full bg-gradient-to-tr from-primary-fixed to-secondary-fixed opacity-30 blur-3xl"></div>

        <img
          src={heroImage}
          alt="ayam"
          className="relative z-10 h-[350px] w-full rotate-3 rounded-[2rem] object-cover shadow-xl transition duration-500 hover:rotate-0 md:h-[450px]"
        />

        <div className="animate-float absolute left-8 top-1/4 z-20 rounded-full bg-white p-4 shadow-lg">
          <FaFire className="text-3xl text-primary" />
        </div>

        <div className="animate-float-rotate absolute bottom-1/4 right-8 z-20 rounded-full bg-white p-4 shadow-lg">
          <FaStar className="text-2xl text-yellow-500" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
