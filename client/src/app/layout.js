import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import "./globals.css";
import Providers from "./components/Providers";
import { company, developer } from "./data/site";
import StyledComponentsRegistry from "./registry";

export const metadata = {
  metadataBase: new URL(company.url),
  title: { default: company.name, template: `%s | ${company.name}` },
  description: company.description,
  keywords:
    "career growth, job opportunities, professional development, career advice, job search tips, career solutions",
  authors: [developer],
  creator: developer.name,
  openGraph: {
    type: "website",
    siteName: company.name,
    title: company.name,
    description: company.description,
    images: ["/assets/logo.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StyledComponentsRegistry>
          <Providers>{children}</Providers>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
