import { FaMapMarkerAlt, FaClock } from "react-icons/fa";

function Location() {
  return (
    <section
      id="location"
      className="mx-auto max-w-container-max px-margin-mobile py-section-gap-sm md:px-margin-desktop"
    >
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="font-display text-3xl font-bold text-on-surface">
              Kunjungi Kami
            </h2>
            <p className="mt-2 text-on-surface-variant">
              Bisa dine-in dengan suasana yang nyaman, atau takeaway untuk
              dinikmati di rumah.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-container text-primary">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-on-surface">
                  Alamat
                </h4>
                <p className="text-on-surface-variant">
                  Jl. Mahasiswa Merdeka No. 45, Food Court Area
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-container text-primary">
                <FaClock />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-on-surface">
                  Jam Buka
                </h4>
                <p className="text-on-surface-variant">
                  Senin - Minggu: 10.00 - 22.00 WIB
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-80 overflow-hidden rounded-3xl border border-outline-variant/20 bg-surface p-2 shadow-md">
          <div className="absolute inset-2 flex items-center justify-center rounded-2xl bg-surface-container-high">
            <div className="flex flex-col items-center">
              <span className="text-5xl text-error">
                <FaMapMarkerAlt />
              </span>
              <div className="mt-2 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-on-surface shadow-sm">
                GeprekinAja Store
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;
