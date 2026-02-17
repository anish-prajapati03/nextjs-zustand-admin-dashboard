import ProtectedRoute from "@/components/ProtectedRoute";

export default function Dashboard() {
    return (
        <ProtectedRoute>
            <h2>Welcome Admin Dashboard</h2>
        </ProtectedRoute>
    );
}
