import { Anek_Latin, Mukta } from "next/font/google";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import Providers from "./components/Providers";
import { company, developer } from "./data/site";
import StyledComponentsRegistry from "./registry";

const anek = Anek_Latin({ subsets: ["latin"], variable: "--font-anek" });
const mukta = Mukta({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-mukta",
});

export const metadata = {
  metadataBase: new URL(company.url),
  title: { default: company.name, template: `%s | ${company.name}` },
  description: company.description,
  keywords:
    "jobs in India, job search, hiring, recruitment, post a job, Vision Hire Solutions",
  authors: [developer],
  creator: developer.name,
  openGraph: {
    type: "website",
    siteName: company.name,
    title: company.name,
    description: company.description,
  },
};

export const viewport = { themeColor: "#0a4a45" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${anek.variable} ${mukta.variable}`}>
      <body>
        <StyledComponentsRegistry>
          <Providers>{children}</Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
