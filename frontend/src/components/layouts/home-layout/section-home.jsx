import { useLocation } from "react-router-dom";

export const SectionHome = () => {
  const location = useLocation();

  const titles = {
    "/gioithieu": "Giới thiệu",
    "/banggia": "Bảng giá",
    "/tintuc": "Tin tức",
    "/lienhe": "Liên hệ",
    "/danhmuc": "Danh mục sản phẩm",
  };

  const title = titles[location.pathname] || "Trang";

  return (
    <div
      className="text-center py-20 text-white"
      style={{
        backgroundImage:
          "url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTn9XrR55MW_37_RP2NAZ2P1UJBoBlVICxuQQ&s)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <p className="text-sm text-gray-500">
        Trang chủ / <span className="text-yellow-400">{title}</span>
      </p>
      <h1 className="text-4xl font-bold mt-2">{title}</h1>
    </div>
  );
};