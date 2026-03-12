export const BangGiaPage = () => {
  const products = [
    {
      name: "Nắp bể âm sàn 800x800",
      size: "800x800",
      price: "2,200,000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/0524422e754caf12f65d-480x480.jpg",
    },
    {
      name: "Nắp bể âm sàn 600x600",
      size: "600x600",
      price: "1,600,000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/0524422e754caf12f65d-480x480.jpg",
    },
    {
      name: "Nắp bể âm sàn 450x450",
      size: "450x450",
      price: "1,200,000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/0524422e754caf12f65d-480x480.jpg",
    },
    {
      name: "Trụ nước đa năng TQ2",
      size: "32x9cm",
      price: "1,600,000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/0524422e754caf12f65d-480x480.jpg",
    },
    {
      name: "Trụ nước đa năng TQ01",
      size: "32x9cm",
      price: "1,600,000đ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/0524422e754caf12f65d-480x480.jpg",
    },
    {
      name: "Xe đẩy thuốc tiêm",
      size: "",
      price: "Liên hệ",
      img: "https://inoxtrungquy.com/image/cache/catalog/san-pham/nap-be-am-san/0524422e754caf12f65d-480x480.jpg",
    },
  ];

  return (
    <div className="container mx-auto px-6 max-w-4xl">
      <div className="grid grid-cols-12 gap-8">
        
        {/* FILTER LEFT */}
        <div className="col-span-3">
          <h3 className="font-semibold mb-4">Giá</h3>

          <div className="space-y-2 text-sm">
            <label className="flex gap-2">
              <input type="radio" name="price" /> Tất cả
            </label>
            <label className="flex gap-2">
              <input type="radio" name="price" /> Dưới 100k
            </label>
            <label className="flex gap-2">
              <input type="radio" name="price" /> Từ 100k - 200k
            </label>
            <label className="flex gap-2">
              <input type="radio" name="price" /> Từ 200k - 500k
            </label>
            <label className="flex gap-2">
              <input type="radio" name="price" /> Trên 500k
            </label>
          </div>

          <h3 className="font-semibold mt-8 mb-4">Kích thước</h3>

          <div className="space-y-2 text-sm">
            <label className="flex gap-2">
              <input type="checkbox" /> Lớn
            </label>
            <label className="flex gap-2">
              <input type="checkbox" /> Nhỏ
            </label>
            <label className="flex gap-2">
              <input type="checkbox" /> Vừa
            </label>
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="col-span-9">
          
          {/* SORT */}
          <div className="mb-6">
            <span className="font-semibold mr-4">Sắp xếp theo:</span>

            <label className="mr-4 text-sm">
              <input type="radio" name="sort" /> Mặc định
            </label>

            <label className="mr-4 text-sm">
              <input type="radio" name="sort" /> Tên (A - Z)
            </label>

            <label className="mr-4 text-sm">
              <input type="radio" name="sort" /> Giá (Thấp &gt; Cao)
            </label>

            <label className="mr-4 text-sm">
              <input type="radio" name="sort" /> Giá (Cao &gt; Thấp)
            </label>
          </div>

          {/* GRID PRODUCT */}
          <div className="grid grid-cols-3 gap-8">
            {products.map((p, i) => (
              <div key={i}>
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-[260px] object-cover"
                />

                <h4 className="mt-3 font-medium">{p.name}</h4>
                <p className="text-sm text-gray-500">{p.size}</p>

                <p className="text-orange-500 font-semibold mt-1">
                  {p.price}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};