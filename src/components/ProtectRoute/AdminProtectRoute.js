import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";

export default function ProtectAdminRoute({ children }) {
  const [searchParams] = useSearchParams();
  const store = searchParams.get("store") || localStorage.getItem("storeHash");
  console.log("store-AdminProtectRoute", store);
  const [loading, setLoading] = useState(true);
  const [validStore, setValidStore] = useState(false);

  useEffect(() => {
    const verifyStore = async () => {
      if (!store) {
        setLoading(false);
        setValidStore(false);
        return;
      }

      try {
        const response = await axios.get(
          `${process.env.REACT_APP_BACKEND_HOST}/api/verify-admin/store`,
          {
            params: {
              store: store,
            },
          },
        );
        console.log("response-AdminProtectRoute", response);
        if (response.status === 200) {
          setValidStore(true);
          localStorage.setItem("storeHash", store);
          localStorage.setItem("bg_c_adminId", response.data.data._id);
        } else {
          setValidStore(false);
        }
      } catch (error) {
        console.error("verify-admin error", error);
        setValidStore(false);
      } finally {
        setLoading(false);
      }
    };

    verifyStore();
  }, [store]);

  if (loading) return <div>Loading...</div>;

  if (!validStore) return <Navigate to="/not-found" replace />;

  return children;
}
