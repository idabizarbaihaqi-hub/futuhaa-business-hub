export const company = {
  name: "CV. ALFUTUHAAT",
  short: "ALFUTUHAAT",
  tagline: "Distributor telur, Indomie, dan kebutuhan usaha",
  headline: "Mitra Distribusi Terbaik untuk Kebutuhan Usaha Anda",
  supporting:
    "Solusi distribusi telur, Indomie, dan kebutuhan usaha dengan pelayanan profesional, harga kompetitif, serta pengiriman yang dapat diandalkan.",
  address: "Jl. Cimuncang No. 26, Cibeunying Kidul, Kota Bandung, Jawa Barat",
  contactName: "AGUNG CHASTA",
  whatsapp: "0812-2155-6554",
  whatsappUrl: "https://wa.me/6281221556554",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Jl.+Cimuncang+No.+26+Cibeunying+Kidul+Bandung",
};

export const rupiah = (n: number) => "Rp " + new Intl.NumberFormat("id-ID").format(Math.round(n));

/** Shown whenever a preview-only action is triggered. No backend is connected yet. */
export const PREVIEW_NOTE = "Pratinjau desain — aksi ini belum terhubung ke sistem.";
