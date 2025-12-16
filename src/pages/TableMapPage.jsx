import TableMap from "../components/TableMap";
import { useAuth } from "../context/AuthContext";

function TableMapPage() {
  const { isAdmin } = useAuth();
  return <TableMap isAdmin={isAdmin} />;
}

export default TableMapPage;
