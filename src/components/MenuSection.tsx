import { menus } from "../data/menu"
import { FaFire } from "react-icons/fa"

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value)
}

function MenuSection() {
  return (
    <section
      id="menu"
      className="mx-auto max-w-container-max px-margin-mobile py-section-gap-sm md:px-margin-desktop md:py-section-gap-lg"
    >
      <div className="mb-12 text-center">
        <h2 className="font-display text-3xl font-bold text-on-surface">
          Popular Menu
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-on-surface-variant">
          Pilih menu favoritmu, atur level pedasnya, dan nikmati kelezatannya.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {menus.map((menu) => (
          <div
            key={menu.id}
            className="group flex flex-col overflow-hidden rounded-[2rem] border border-outline-variant/30 bg-surface shadow-sm transition hover:shadow-md"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={menu.image}
                alt={menu.nama}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              {menu.badge && (
                <div className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-on-primary shadow-sm">
                  {menu.badge}
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-4 p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-bold text-on-surface">
                  {menu.nama}
                </h3>

                <div className="flex shrink-0 items-start gap-1 pt-2 text-primary">
                  {Array.from({ length: menu.level }).map((_, index) => (
                    <FaFire key={index} className="text-sm" />
                  ))}
                </div>
              </div>

              <p className="mt-auto font-display text-2xl font-bold text-primary">
                {formatRupiah(menu.harga)}
              </p>

              <a
                href="#order"
                className="mt-2 rounded-xl bg-secondary-container py-3 text-center text-sm font-semibold text-on-secondary-container transition hover:bg-secondary-fixed"
              >
                Pesan
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MenuSection