//
// 📄 FILE: src/app/layout.tsx
//
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider"; // <-- 1. IMPORT
import { ThemeToggle } from "@/components/theme-toggle"; // <-- Import here
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
	applicationName: "IFGF Volunteer",
	title: "IFGF Volunteer App",
	description: "Volunteer scheduling and resource hub for IFGF.",
	manifest: "/manifest.json", // Tells the browser where to find the manifest
	appleWebAppCapable: true,
	appleWebAppStatusBarStyle: "default",
	appleWebAppTitle: "IFGF Volunteer",
	icons: [
		{ rel: "icon", url: "/icons/favicon.svg", type: "image/svg+xml" },
		{ rel: "icon", url: "/icons/favicon-96x96.png", sizes: "96x96" },
		{
			rel: "apple-touch-icon",
			url: "/icons/apple-touch-icon.png",
			sizes: "180x180",
		},
	],
};

//
// 👇 3. ADD this new Viewport export
//
export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 1,
	userScalable: false,
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#003B6F" }, // IFGF Blue
		{ media: "(prefers-color-scheme: dark)", color: "#10141A" }, // Dark Blue
	],
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={cn("h-screen overflow-hidden", inter.className)}>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					{/* Main Container - REMOVE the outer flex div */}
					<div className="flex h-screen flex-col border-collapse overflow-hidden">
						{" "}
						{/* Use flex-col here */}
						{/* Topbar Placeholder */}
						<header className="flex h-[57px] items-center justify-between border-b px-4">
							<p className="font-semibold">IFGF Volunteer</p>
							<ThemeToggle />
						</header>
						{/* Main Content Area - This now contains only the page content */}
						<main className="flex-1 overflow-hidden">
							{" "}
							{/* Ensure this takes remaining space and handles overflow */}
							{children} {/* app/page.tsx renders here */}
						</main>
						{/* Footer */}
						<footer className="border-t p-2 text-center text-xs text-muted-foreground">
							Joy can make mistakes, so double-check its responses.
						</footer>
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}
