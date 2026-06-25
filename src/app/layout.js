import "@/style/globals.css";
import vazirFont from "@/constants/localFonts";

export const metadata = {
  title: "Blog-App",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirFont.variable} font-sans`}>
      <body>{children}</body>
    </html>
  );
}
