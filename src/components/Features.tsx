import {
  FaUtensils,
  FaFire,
  FaPepperHot,
  FaMoneyBillWave,
} from "react-icons/fa";

const features = [
  {
    icon: <FaUtensils />,
    title: "Ayam crispy & gurih",
    bg: "bg-secondary-fixed",
    text: "text-on-secondary-fixed",
  },
  {
    icon: <FaFire />,
    title: "Sambal fresh setiap hari",
    bg: "bg-error-container",
    text: "text-on-error-container",
  },
  {
    icon: <FaPepperHot />,
    title: "Level pedas pilihan",
    bg: "bg-primary-fixed",
    text: "text-on-primary-fixed",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Harga ramah mahasiswa",
    bg: "bg-surface-container-highest",
    text: "text-on-surface",
  },
];

function Features() {
  return (
    <section className="bg-surface-container-low px-margin-mobile py-section-gap-sm md:px-margin-desktop">
      <div className="mx-auto max-w-container-max">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
          {features.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center gap-4 rounded-2xl bg-surface p-6 text-center shadow-sm transition hover:shadow-md"
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl ${item.bg} ${item.text}`}
              >
                {item.icon}
              </div>

              <h3 className="text-sm font-semibold text-on-surface">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
