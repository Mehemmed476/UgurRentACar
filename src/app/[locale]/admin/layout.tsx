import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ModeToggle } from "@/components/mode-toggle";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // Middleware koruyor ama burada da çift dikiş güvenlik yapalım
  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
      <nav className="border-b bg-white dark:bg-zinc-900 p-4 flex justify-between items-center shadow-sm">
        <h1 className="font-bold text-xl text-blue-600">Uğur Rent a Car | Admin</h1>
        <div className="flex items-center gap-4">
          <ModeToggle />
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
            Hoş geldin, {session.user?.name}
          </span>
        </div>
      </nav>
      <main className="p-4 md:p-8 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}