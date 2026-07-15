"use client";

const inspirations = [
  {
    id: 1,
    title: "The Lagos Gala",
    location: "Nigeria",
    year: "2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCMTgHUrYJKWT07GohiVHVDyyE98TIF3MBdM552Mq_OIj_bDwj570LQPlVCJNoKEocgPAf-kiWVEo8U0J4aNOdGX0A2RVDlDZXiiOJG9S-2OUWulSZmL2XhyYNTpqclMuiedJlXHZTwEsqq83nJidYwOqNJyL_gnmpyr0xuQhS2ZyL3HAqBaReSwHKpk62RIS0mhyAPngg-b_x2d0uPTEnCfRkysCuI4HroCK8MEJ3y6rwnkVCEXc6ldXzVqc50EDqiiNFdiOHqRZQ",
  },
  {
    id: 2,
    title: "Savoy Residency",
    location: "London",
    year: "2023",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJgqhuqLdvYzC5mPSGxfpKZ36pjAY3K9kSpJEcoUTCqyrl_3cCmQvr2ZcNN8gn-3CBsLCbwkVNUH7xgQkBjISACGg6FdZcU-vOg5ScN95W_ids7nSVrLTFIC32G-1_fZ_VKPJKCP7dMZ6DeZ3nvVmY3WHaKVWdwDzh2MfEUMOODT72n0tf5nvt7_jr3EU39IsrsZJ2nCMibFrq93HpyGUNZbEyKFm_jLXv1YR0-DY3re48DU8on5TjkEBMZ5YmnrCM9v9KiPhewp0",
  },
  {
    id: 3,
    title: "Midsummer Bloom",
    location: "Cotswolds",
    year: "2024",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwj3ocuXkfM-gFBbHe2DvJCUKSpnnL3vIixYtrKbY_h4mLkuBtTBaa0T10uQQdtQR2_UXl-BAvwInvQ1HMdPH-MSdBq8REQLnDKDw_3lbBTdQN8p6YM4bW1Q693jPNIhX4HC6o90LKr371P2EpmsTrPAKmS8sW1e6HtGc2CoxlCGlV6951z_CziS19zr91p7YODLRHbyjLmuZ0o8n45n9yg9gCFtzgvgBQneO9QXuXgPvh7tT1ODpEX5ngjNcQm9fsZBbqy7CP9xQ",
  },
  {
    id: 4,
    title: "The Gold Standard",
    location: "Abuja",
    year: "2023",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdjlKJbeuK02WS1woO4kt6nVaqNBqQ41nMQPuljtt5eHNUwX79wqBxcgGgXaw4mlFQ6bEvTpOKTyVZoRLTlQm5nsGSqh_xs1NRSVWXa0tZLSnM_hiMgQBNvvrI8OonOojUfjNmEPl0wofMHNZZq64tbasXih-ezGI06hv-1XD--6c9qo8iHUQw_Vscb0no2sWFFJd0kkumH8uQ_8fD4sUWpLEtltwBhDeRTL5C_BO8Y27YA2MxX0gWVmH0XaaCw_OUzcfkv4yzXgo",
  },
];

export default function Gallery() {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          The Inspiration Gallery
        </h2>
        <p className="text-gray-500 text-lg max-w-2xl">
          A curated selection of our most prestigious recent projects across Nigeria and the UK.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {inspirations.map((item, index) => (
          <div 
            key={item.id} 
            className={`group cursor-pointer ${index === 1 || index === 2 ? 'md:mt-8' : ''}`}
          >
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src={item.image}
                alt={item.title}
              />
            </div>
            <div className="mt-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C6A43F]">
                {item.location} • {item.year}
              </span>
              <h3 className="text-xl font-bold text-gray-900 mt-1 group-hover:text-[#D32F2F] transition-colors">
                {item.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}