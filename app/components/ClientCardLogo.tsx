import { useCallback, useState } from "react";

// Articles store many logo backgrounds (Splash_Image_Background__c): white, greys, gradients, or nothing.
// Cards show two looks only: a white logo area for a light value, and the dark card color for all others.
export function isLightBackground(value: string | null | undefined): boolean {
	const first = value?.match(/#[0-9a-f]{3,8}|rgba?\([^)]*\)/i)?.[0];
	if (!first) return false;
	let rgb: number[];
	if (first.startsWith("#")) {
		const hex = first.length < 6 ? first.slice(1).split("").map((c) => c + c).join("") : first.slice(1);
		rgb = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
	} else {
		rgb = first.replace(/^rgba?\(|\)$/g, "").split(",").slice(0, 3).map(Number);
	}
	return (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000 > 140;
}

// Logo files differ in shape: a wide wordmark and a square mark need different boxes to look the same size.
// Each logo gets the same visible area, sized from its own width and height once the file loads.
// A small file is never drawn at more than 1.3 times its own size, so it does not blur.
const LOGO_AREA = 9000;
const LOGO_MAX_WIDTH = 240;
const LOGO_MAX_HEIGHT = 88;
const LOGO_MAX_UPSCALE = 1.3;

export function CardLogo({ src, alt }: { src: string; alt: string }) {
	const [size, setSize] = useState<{ width: number; height: number } | null>(null);
	const measure = useCallback((img: HTMLImageElement | null) => {
		if (!img || !img.complete || !img.naturalWidth || !img.naturalHeight) return;
		const ratio = img.naturalWidth / img.naturalHeight;
		let width = Math.sqrt(LOGO_AREA * ratio);
		let height = width / ratio;
		// Vector files have no fixed pixel size, so the blur limit applies to bitmap files only.
		const isVector = /\.svg(\?|$)/i.test(src);
		const scale = Math.min(
			1,
			LOGO_MAX_WIDTH / width,
			LOGO_MAX_HEIGHT / height,
			isVector ? 1 : (img.naturalWidth * LOGO_MAX_UPSCALE) / width,
		);
		width = Math.round(width * scale);
		height = Math.round(height * scale);
		setSize((prev) => (prev && prev.width === width && prev.height === height ? prev : { width, height }));
	}, [src]);
	return (
		<img
			ref={measure}
			onLoad={(event) => measure(event.currentTarget)}
			src={src}
			alt={alt}
			style={size ? { width: size.width, height: size.height } : { width: 180, height: 56 }}
			className="object-contain max-w-full max-h-full"
		/>
	);
}
