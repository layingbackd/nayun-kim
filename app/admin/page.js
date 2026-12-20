import BodyClass from "@/components/BodyClass";
import AdminApp from "@/components/AdminApp";

export const metadata = {
  title: "관리자 — Nayun Kim",
};

export default function AdminPage() {
  return (
    <>
      <BodyClass className="admin-body" />
      <div className="admin-body">
        <AdminApp />
      </div>
    </>
  );
}
