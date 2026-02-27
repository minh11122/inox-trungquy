export const FooterHome = () => {
  return (
    <footer className="bg-[#1f1f1f] text-gray-300 relative">
      {/* ===== WHITE AREA ===== */}
      <div className="bg-gray-100 pt-16 pb-24">
        <div className="max-w-6xl mx-auto px-4 relative">
          {/* REGISTER BOX */}
          <div className="bg-[#d79a2b] rounded-xl px-6 md:px-12 py-10 text-center
                          relative translate-y-1/2 shadow-lg">
            <h2 className="text-white text-2xl md:text-3xl font-bold mb-3">
              ĐĂNG KÍ TƯ VẤN & BÁO GIÁ
            </h2>
            <p className="text-yellow-100 mb-6">
              Nhận thông tin sản phẩm mới nhất, tin khuyến mãi và nhiều hơn nữa.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg bg-[#e0b35a] placeholder-white/80 text-white outline-none"
              />
              <input
                type="text"
                placeholder="Tên"
                className="w-full px-4 py-3 rounded-lg bg-[#e0b35a] placeholder-white/80 text-white outline-none"
              />
            </div>

            <button className="w-full border border-white text-white py-3 rounded-lg font-semibold hover:bg-white hover:text-[#d79a2b] transition">
              ĐĂNG KÝ
            </button>
          </div>
        </div>
      </div>

      {/* ===== MAIN FOOTER (BLACK) ===== */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Company info */}
        <div>
          <div className="text-yellow-500 text-3xl font-bold mb-4">IQ</div>

          <p className="mb-2">
            <span className="font-semibold">Địa chỉ:</span> 28 An Dương,
            phường Quảng Tâm, TP Thanh Hóa
          </p>
          <p className="mb-2">
            <span className="font-semibold">Điện thoại:</span> 0979.263.667
          </p>
          <p>
            <span className="font-semibold">Email:</span>{" "}
            inoxtrungquy@gmail.com
          </p>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-white font-semibold mb-4 border-b-2 border-yellow-500 inline-block pb-1">
            Thông tin công ty
          </h3>
          <ul className="space-y-2 mt-4">
            <li className="hover:text-yellow-500 cursor-pointer">Giới thiệu</li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Thông tin vận chuyển
            </li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Quy định và Điều khoản
            </li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Chính sách bảo mật
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-white font-semibold mb-4 border-b-2 border-yellow-500 inline-block pb-1">
            Hỗ trợ khách hàng
          </h3>
          <ul className="space-y-2 mt-4">
            <li className="hover:text-yellow-500 cursor-pointer">
              Thông tin vận chuyển
            </li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Câu hỏi thường gặp
            </li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Quy định và Điều khoản
            </li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Chính sách bảo mật
            </li>
            <li className="hover:text-yellow-500 cursor-pointer">Giới thiệu</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="text-white font-semibold mb-4 border-b-2 border-yellow-500 inline-block pb-1">
            Dịch vụ khách hàng
          </h3>
          <ul className="space-y-2 mt-4">
            <li className="hover:text-yellow-500 cursor-pointer">Giới thiệu</li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Câu hỏi thường gặp
            </li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Chính sách bảo mật
            </li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Quy định và Điều khoản
            </li>
            <li className="hover:text-yellow-500 cursor-pointer">
              Thông tin vận chuyển
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-black text-center text-sm py-4 text-gray-400">
        © Copyright 2022-2026 Inox Trung Quý. Thiết kế bởi Zozo
      </div>
    </footer>
  );
};