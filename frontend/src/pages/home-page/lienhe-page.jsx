export const LienHePage = () => {
  return (
    <div className="bg-gray-100 py-10">
      <div className="container mx-auto px-6 max-w-4xl">

        {/* TOP CONTACT INFO */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          
          <div className="bg-white p-6 shadow-sm flex gap-4 items-center">
            <div className="w-10 h-10 border-2 border-yellow-500 rounded-full flex items-center justify-center text-yellow-500">
              📍
            </div>
            <div>
              <h4 className="font-semibold">Địa chỉ</h4>
              <p className="text-gray-500 text-sm">
                28 An Dương, phường Quảng Tâm, TP Thanh Hóa
              </p>
            </div>
          </div>

          <div className="bg-white p-6 shadow-sm flex gap-4 items-center">
            <div className="w-10 h-10 border-2 border-yellow-500 rounded-full flex items-center justify-center text-yellow-500">
              📞
            </div>
            <div>
              <h4 className="font-semibold">Điện thoại</h4>
              <p className="text-gray-500 text-sm">0979.263.667</p>
            </div>
          </div>

          <div className="bg-white p-6 shadow-sm flex gap-4 items-center">
            <div className="w-10 h-10 border-2 border-yellow-500 rounded-full flex items-center justify-center text-yellow-500">
              ✉️
            </div>
            <div>
              <h4 className="font-semibold">Email</h4>
              <p className="text-gray-500 text-sm">inoxtrungquy@gmail.com</p>
            </div>
          </div>

        </div>

        {/* CONTACT FORM */}
        <div className="grid grid-cols-12 gap-10 mb-10">

          <div className="col-span-4">
            <h2 className="text-xl font-semibold">Thông tin liên hệ</h2>
          </div>

          <div className="col-span-8 bg-white p-6 shadow-sm">

            <div className="grid grid-cols-2 gap-6 mb-4">
              <div>
                <label className="text-sm font-medium">
                  Tên đầy đủ <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Tên của bạn"
                  className="w-full border mt-1 p-2"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Địa chỉ Email"
                  className="w-full border mt-1 p-2"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="text-sm font-medium">
                Nội dung <span className="text-red-500">*</span>
              </label>
              <textarea
                placeholder="Nội dung"
                className="w-full border mt-1 p-2 h-32"
              />
            </div>

            <button className="bg-yellow-500 text-white px-6 py-2">
              Gửi đi
            </button>

          </div>

        </div>

        {/* MAP */}
        <div className="w-full h-[400px]">
          <iframe
            title="map"
            src="https://maps.google.com/maps?q=hanoi&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full border-0"
          ></iframe>
        </div>

      </div>
    </div>
  );
};