export default function RoleRoute({ children, role }) {
  const userRole = sessionStorage.getItem("role");

  return userRole === role ? children : <Navigate to="/dashboard" />;
}