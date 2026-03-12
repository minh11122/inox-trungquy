export const GioiThieuPage = () => {
  return (
    <div className="bg-gray-100 py-16">
      <div className="container mx-auto px-6 max-w-4xl">
        
        {/* TEXT TOP */}
        <p className="text-gray-500 mb-8">
          Với nhiều năm kinh nghiệm trong lĩnh vực giúp việc gia đình, chúng tôi
          tự hào đang là giải pháp dọn nhà tốt nhất và tiện lợi nhất cho phụ nữ
          Việt.
        </p>

        {/* TITLE */}
        <h2 className="text-4xl font-bold mb-6">
          Cam kết của chúng tôi
        </h2>

        {/* TAB MENU */}
        <div className="flex gap-6 mb-6 text-lg">
          <span className="text-yellow-500 font-semibold">Giới thiệu</span>
          <span className="text-gray-400">|</span>
          <span className="hover:text-yellow-500 cursor-pointer">Giới thiệu</span>
          <span className="text-gray-400">|</span>
          <span className="hover:text-yellow-500 cursor-pointer">Giới thiệu</span>
        </div>

        {/* DESCRIPTION */}
        <p className="text-gray-500 mb-6">
          Với nhiều năm kinh nghiệm trong lĩnh vực giúp việc gia đình, chúng tôi
          tự hào đang là giải pháp dọn nhà tốt nhất và tiện lợi nhất cho phụ nữ
          Việt.
        </p>

        {/* LIST */}
        <ul className="space-y-2 mb-6">
          <li>Đặt dịch vụ chỉ với vài bước đơn giản</li>
          <li>Bảo hành chất lượng dịch vụ</li>
          <li>Đổi nhân viên giúp việc</li>
          <li>Quản lý lịch sử, số tiền đã sử dụng</li>
          <li>Chính sách hoàn tiền</li>
          <li>Bảo hành chất lượng dịch vụ</li>
        </ul>

        {/* FOOT TEXT */}
        <p className="text-gray-500">
          Người giúp việc nhà tiêu chuẩn, đáng tin cậy, có đầy đủ hồ sơ. Công ty
          chúng tôi chịu trách nhiệm tuyển chọn, đào tạo và quản lý.
        </p>

      </div>
    </div>
  );
};