import { ImageResponse } from "next/og";

export const alt = "Manuel Murillo | Full-stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					padding: 96,
					background: "#121212",
					color: "#F5F5F5",
				}}
			>
				<div style={{ fontSize: 88 }}>Manuel Murillo</div>
				<div style={{ fontSize: 48, marginTop: 24, color: "#A6A6A6" }}>
					Full-stack Developer
				</div>
				<div style={{ fontSize: 32, marginTop: 56, color: "#A6A6A6" }}>
					React · Next.js · TypeScript · C# .NET
				</div>
			</div>
		),
		size,
	);
}
