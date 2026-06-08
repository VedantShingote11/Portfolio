import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "My Portfolio",
  description: "Thank you for seeing my portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="">
        <Navbar />
        <div className="h-[94vh]">
          {children}
        </div>
      </body>
    </html>
  );
}
