import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="font-work-sans bg-slate-200 px-1 md:px-2 py-1 flex flex-col gap-1 h-screen">
      <Header />
      <div className=" flex h-11/12 gap-1">
        <Sidebar />
        <div className="bg-white rounded-lg flex-1">{children}</div>
      </div>
    </main>
  );
}
