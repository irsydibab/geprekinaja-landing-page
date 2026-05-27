import { useMemo, useState } from "react";
import { FaTrash, FaPlus } from "react-icons/fa";
import { menus } from "../data/menu";

type PaymentMethod = "COD" | "E-Wallet";

type CartItem = {
  id: number;
  nama: string;
  harga: number;
  jumlah: number;
};

function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

function OrderForm() {
  const [nama, setNama] = useState("");
  const [telepon, setTelepon] = useState("");
  const [alamat, setAlamat] = useState("");
  const [menuId, setMenuId] = useState("");
  const [jumlah, setJumlah] = useState("");
  const [kodePromo, setKodePromo] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("COD");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const selectedMenu = useMemo(() => {
    return menus.find((menu) => menu.id === Number(menuId));
  }, [menuId]);

  const jumlahNumber = Number(jumlah) || 0;

  const totalBayar = cart.reduce((total, item) => {
    return total + item.harga * item.jumlah;
  }, 0);

  function handleAddToCart() {
    if (!selectedMenu || jumlahNumber < 1) {
      alert("Pilih menu dan jumlah pesanan terlebih dahulu.");
      return;
    }

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === selectedMenu.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.id === selectedMenu.id
            ? { ...item, jumlah: item.jumlah + jumlahNumber }
            : item
        );
      }

      return [
        ...prevCart,
        {
          id: selectedMenu.id,
          nama: selectedMenu.nama,
          harga: selectedMenu.harga,
          jumlah: jumlahNumber,
        },
      ];
    });

    setMenuId("");
    setJumlah("");
  }

  function handleRemoveItem(id: number) {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  }

  function handleSubmit() {
    if (!nama || !telepon || !alamat || cart.length === 0) {
      alert("Lengkapi data pembeli dan tambahkan minimal 1 pesanan.");
      return;
    }

    const daftarPesanan = cart
      .map((item, index) => {
        const subtotal = item.harga * item.jumlah;
        return `${index + 1}. ${item.nama} x${item.jumlah} = ${formatRupiah(
          subtotal
        )}`;
      })
      .join("\n");

    const paymentInfo =
      payment === "E-Wallet"
        ? "Mohon kirimkan QR/barcode pembayaran."
        : "Saya akan bayar saat pesanan diterima.";

    const pesan = `
Halo GeprekinAja, saya mau pesan.

Nama: ${nama}
No Telepon: ${telepon}
Alamat: ${alamat}

Pesanan:
${daftarPesanan}

Kode Promo: ${kodePromo || "-"}
Total Bayar: ${formatRupiah(totalBayar)}

Metode Pembayaran: ${payment}
${paymentInfo}
`;

    const nomorPenjual = "62882009994714";
    const whatsappUrl = `https://wa.me/${nomorPenjual}?text=${encodeURIComponent(
      pesan
    )}`;

    window.open(whatsappUrl, "_blank");
  }

  return (
    <section
      id="order"
      className="bg-surface-container-low px-margin-mobile py-section-gap-sm md:px-margin-desktop md:py-section-gap-lg"
    >
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-outline-variant/20 bg-surface p-6 shadow-md md:p-10">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-bold text-on-surface">
            Pesan Sekarang
          </h2>
          <p className="mt-2 text-on-surface-variant">
            Isi data pembeli, tambahkan menu ke keranjang, lalu kirim ke WhatsApp.
          </p>
        </div>

        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="nama" className="text-sm font-semibold text-on-surface">
                Nama Pembeli
              </label>
              <input
                id="nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                type="text"
                placeholder="Masukkan nama Anda"
                className="rounded-xl border-2 border-outline-variant bg-surface-container-lowest px-4 py-3 outline-none transition focus:border-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="telepon" className="text-sm font-semibold text-on-surface">
                Nomor Telepon
              </label>
              <input
                id="telepon"
                value={telepon}
                onChange={(e) => setTelepon(e.target.value)}
                type="tel"
                placeholder="08xx xxxx xxxx"
                className="rounded-xl border-2 border-outline-variant bg-surface-container-lowest px-4 py-3 outline-none transition focus:border-primary"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="alamat" className="text-sm font-semibold text-on-surface">
              Alamat Lengkap
            </label>
            <textarea
              id="alamat"
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              rows={3}
              placeholder="Masukkan detail alamat pengiriman"
              className="resize-none rounded-xl border-2 border-outline-variant bg-surface-container-lowest px-4 py-3 outline-none transition focus:border-primary"
            />
          </div>

          <div className="rounded-2xl border border-outline-variant/40 bg-white p-4">
            <p className="mb-4 font-display text-xl font-bold text-on-surface">
              Tambah Pesanan
            </p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_140px]">
              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-on-surface">Pilih Menu</p>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex w-full items-center justify-between rounded-xl border-2 border-outline-variant bg-surface-container-lowest px-4 py-3 text-left outline-none transition hover:border-primary focus:border-primary"
                  >
                    <span className="text-on-surface">
                      {selectedMenu ? selectedMenu.nama : "Pilih menu"}
                    </span>
                    <span className={isMenuOpen ? "rotate-180 transition" : "transition"}>
                      ▼
                    </span>
                  </button>

                  {isMenuOpen && (
                    <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-outline-variant bg-white shadow-lg">
                      {menus.map((menu) => (
                        <button
                          key={menu.id}
                          type="button"
                          onClick={() => {
                            setMenuId(String(menu.id));
                            setIsMenuOpen(false);
                          }}
                          className="grid w-full grid-cols-[1fr_auto] items-center gap-4 border-b border-surface-container px-4 py-3 text-left transition last:border-b-0 hover:bg-primary-fixed"
                        >
                          <span className="min-w-0 truncate font-medium text-on-surface">
                            {menu.nama}
                          </span>
                          <span className="shrink-0 whitespace-nowrap font-bold text-primary">
                            {formatRupiah(menu.harga)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="jumlah" className="text-sm font-semibold text-on-surface">
                  Jumlah
                </label>
                <input
                  id="jumlah"
                  value={jumlah}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d*$/.test(value)) setJumlah(value);
                  }}
                  type="text"
                  inputMode="numeric"
                  placeholder="1"
                  className="no-spinner rounded-xl border-2 border-outline-variant bg-surface-container-lowest px-4 py-3 outline-none transition focus:border-primary"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-secondary-container py-3 font-semibold text-on-secondary-container transition hover:bg-secondary-fixed"
            >
              <FaPlus />
              Tambah ke Pesanan
            </button>
          </div>

          <div className="rounded-2xl border border-outline-variant/40 bg-white p-4">
            <p className="mb-4 font-display text-xl font-bold text-on-surface">
              Daftar Pesanan
            </p>

            {cart.length === 0 ? (
              <p className="text-sm italic text-on-surface-variant">
                Belum ada pesanan.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-[1fr_auto] items-center gap-4 rounded-xl bg-surface-container-low p-3"
                  >
                    <div>
                      <p className="font-semibold text-on-surface">{item.nama}</p>
                      <p className="text-sm text-on-surface-variant">
                        {item.jumlah} x {formatRupiah(item.harga)}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <p className="whitespace-nowrap font-bold text-primary">
                        {formatRupiah(item.harga * item.jumlah)}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="rounded-lg bg-error-container p-2 text-error transition hover:bg-error hover:text-white"
                      >
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="promo" className="text-sm font-semibold text-on-surface">
              Kode Promo <span className="text-on-surface-variant">(opsional)</span>
            </label>
            <input
              id="promo"
              value={kodePromo}
              onChange={(e) => setKodePromo(e.target.value)}
              type="text"
              placeholder="Contoh: GEPREKHEMAT"
              className="rounded-xl border-2 border-outline-variant bg-surface-container-lowest px-4 py-3 outline-none transition focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-on-surface">
              Metode Pembayaran
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-xl border-2 border-outline-variant bg-surface-container-lowest px-4 py-3 hover:border-primary">
                <input
                  type="radio"
                  name="payment"
                  checked={payment === "COD"}
                  onChange={() => setPayment("COD")}
                  className="h-5 w-5 accent-primary"
                />
                <span>COD</span>
              </label>

              <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-xl border-2 border-outline-variant bg-surface-container-lowest px-4 py-3 hover:border-primary">
                <input
                  type="radio"
                  name="payment"
                  checked={payment === "E-Wallet"}
                  onChange={() => setPayment("E-Wallet")}
                  className="h-5 w-5 accent-primary"
                />
                <span>E-Wallet</span>
              </label>
            </div>

            <p className="ml-1 text-sm italic text-on-surface-variant">
              {payment === "E-Wallet"
                ? "Penjual akan mengirim QR pembayaran melalui WhatsApp."
                : "Bayar saat pesanan diterima."}
            </p>
          </div>

          <div className="rounded-xl bg-primary-fixed p-4">
            <p className="text-sm text-on-primary-fixed">Total Bayar</p>
            <h3 className="font-display text-2xl font-bold text-primary">
              {formatRupiah(totalBayar)}
            </h3>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 font-semibold text-on-primary shadow-sm transition hover:bg-on-primary-fixed-variant hover:shadow-md"
          >
            Kirim Pesanan via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}

export default OrderForm;