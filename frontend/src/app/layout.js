import Sidebar from "@/components/Sidebar";

export const metadata = {
  title: "Admin Dashboard",
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body>
        {/* shared sidebar stays visible around every page */}
        <div
          style={{
            display: "flex",
          }}
        >
          <Sidebar />

          <main
            style={{
              flex: 1,
              padding: "20px",
            }}
          >
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
