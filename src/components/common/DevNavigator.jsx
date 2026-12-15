import { useNavigate } from "react-router-dom";

const routes = [
  { label: "Landing", path: "/" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "Letters", path: "/letters" },
  { label: "Journal", path: "/journal" },
  { label: "Gallery", path: "/gallery" },
  { label: "Timeline", path: "/timeline" },
  { label: "Partner", path: "/partner" },
  { label: "Settings", path: "/settings" },
];

function DevNavigator() {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 rounded-lg border border-[#E8D8C0] bg-[#f8f3ea]/90 px-3 py-2 shadow-lg backdrop-blur-sm">
      {routes.map(({ label, path }) => (
        <button
          key={path}
          type="button"
          onClick={() => navigate(path)}
          className="rounded-full bg-gradient-to-r from-[#6B4F3B] to-[#8B6A4E] px-4 py-1.5 text-sm font-medium text-white shadow-md transition-all duration-200 hover:scale-105 hover:brightness-110 active:scale-95"
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default DevNavigator;