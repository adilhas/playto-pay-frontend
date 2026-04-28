import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "@/services/api";

import { Button } from "@/components/ui/button";

type MeResponse = {
  user: string;
  merchant_id: number;
};

const Header = () => {
  const [username, setUsername] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get<MeResponse>("/accounts/me/").then((res) => {
      setUsername(res.data.user);
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access");
    navigate("/");
  };

  return (
    <div className="flex items-center justify-between bg-white/80 backdrop-blur px-6 py-4 rounded-2xl shadow-md">
      <div>
        <p className="text-lg font-semibold text-gray-800">{username}</p>
      </div>

      <Button variant="outline" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
};

export default Header;
