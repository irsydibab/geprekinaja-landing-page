function Promo() {
  return (
    <section
      id="promo"
      className="mx-auto max-w-container-max px-margin-mobile py-8 md:px-margin-desktop"
    >
      <div className="relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-[2rem] bg-primary p-8 text-on-primary shadow-lg md:flex-row md:p-12">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-on-primary-fixed-variant opacity-50 blur-2xl"></div>
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-secondary-container opacity-50 blur-2xl"></div>

        <div className="relative z-10 flex max-w-lg flex-col gap-4 text-center md:text-left">
          <div className="mx-auto w-max rounded-full bg-secondary-container px-3 py-1 text-xs font-semibold text-on-secondary-container md:mx-0">
            Promo Spesial!
          </div>

          <h2 className="font-display text-4xl font-extrabold md:text-3xl">
            Beli 2 Paket Gratis Es Teh
          </h2>

          <p className="opacity-90">
            Nikmati promo hemat untuk makan bareng bestie. Berlaku untuk semua
            varian menu Jumbo.
          </p>
        </div>

        <div className="relative z-10 shrink-0">
          <a
            href="#order"
            className="block rounded-full bg-surface px-8 py-4 text-center text-sm font-semibold text-primary shadow-md transition hover:bg-surface-container-low"
          >
            Klaim Promo
          </a>
        </div>
      </div>
    </section>
  )
}

export default Promo