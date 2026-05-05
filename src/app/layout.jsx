import { fontVariables } from "@/fonts/index";
import { Env } from "@/utils/env";
import "./globals.css";
import RootWrapper from "./root-provider";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={fontVariables}>
        <RootWrapper>{children}</RootWrapper>
      </body>
    </html>
  );
}

export const metadata = {
  title: {
    default: "Vertical",
    template: "%s | Next Starter",
  },
  description: "Vertical",
  openGraph: {
    url: Env.site_url,
    images: [{ url: `${Env.site_url}og.jpg`, alt: "Vertical" }],
  },
};
