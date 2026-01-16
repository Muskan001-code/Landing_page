import "./globals.css";



// export const metadata = {
//   title: "Zuhouz",
//   description: "Coming soon ",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
      >
        {children}
      </body>
    </html>
  );
}
