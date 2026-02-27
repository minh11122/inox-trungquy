export const HomePage = () => {
  const products1 = [
    {
      name: "Trụ nước đa năng TQ2",
      price: "1.600.000đ",
      old: "3.250.000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/z3893854306751-86090d29a4f2bafa6c19f468aa776eb2-1-400x400.jpg",
    },
    {
      name: "Trụ nước đa năng TQ01",
      price: "1.600.000đ",
      old: "3.250.000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/z3893854306751-86090d29a4f2bafa6c19f468aa776eb2-1-400x400.jpg",
    },
  ];

  const products2 = [
    {
      name: "Nắp bể âm sàn 800x800",
      price: "2.200.000đ",
      old: "800.000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/0524422e754caf12f65d-400x400.jpg",
    },
    {
      name: "Nắp bể âm sàn 600x600",
      price: "1.600.000đ",
      old: "600.000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/49bdeeb3dad1008f59c0-400x400.jpg",
    },
    {
      name: "Nắp bể âm sàn 450x450",
      price: "1.200.000đ",
      old: "450.000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/709838920ff0d5ae8ce1-400x400.jpg",
    },
  ];

  const categories = [
    {
      name: "Chân bàn ghế",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/gia-ke-xe-day/xe-day-do-an-480x480.jpg",
    },
    {
      name: "Chậu rửa công nghiệp",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/phu1-1608549574-480x480.jpg",
    },
    {
      name: "Cổng inox nghệ thuật",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/noi-that-inox/ban-inox-ma-vang-480x480.jpg",
    },
  ];

  const SectionTitle = ({ children }) => (
    <div className="flex items-center gap-2 mb-6 mt-10">
      <span className="text-orange-500 text-xl">≡</span>
      <h2 className="text-orange-600 font-bold text-lg uppercase">
        {children}
      </h2>
      <div className="flex-1 h-px bg-gray-300 ml-4"></div>
    </div>
  );

  const ProductCard = ({ item }) => (
    <div className="group">
      <div className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-40 object-contain mb-3"
        />
        <h3 className="text-sm font-medium text-gray-700 line-clamp-2">
          {item.name}
        </h3>

        <div className="mt-2">
          <span className="text-orange-600 font-bold">{item.price}</span>
          <span className="text-gray-400 line-through ml-2 text-sm">
            {item.old}
          </span>
        </div>

        <button className="mt-2 text-orange-500 text-sm font-semibold hover:underline">
          THÊM VÀO GIỎ
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-100">
      {/* Banner */}
      <div className="bg-gray-200">
        <img
          src="https://inoxtrungquy.com/image/cache/catalog/banner/artboard-2-1920x960.png"
          alt="banner"
          className="w-full object-cover"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Section 1 */}
        <SectionTitle>TRỤ NƯỚC INOX ĐA NĂNG</SectionTitle>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products1.map((item, i) => (
            <ProductCard key={i} item={item} />
          ))}
        </div>

        {/* Section 2 */}
        <SectionTitle>NẮP BỂ ÂM SÀN</SectionTitle>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products2.map((item, i) => (
            <ProductCard key={i} item={item} />
          ))}
        </div>

        {/* Categories */}
        <SectionTitle>DANH MỤC SẢN PHẨM</SectionTitle>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-3 text-center font-medium text-gray-700">
                {item.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};