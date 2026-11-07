import "./globals.css";

export const metadata = {
  title: "TabNews",
  description: "Clone do TabNews feito com agentes de IA",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
