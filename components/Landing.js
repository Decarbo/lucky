'use client';

import "../styles/styles.css"
import Head from 'next/head';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

export default function Landing() {
	const [showBadge, setShowBadge] = useState(false);
	const splineContainerRef = useRef(null);

	useEffect(() => {
		const handleScroll = () => {
			if (window.scrollY > 80) {
				setShowBadge(true);
			} else {
				setShowBadge(false);
			}
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	useEffect(() => {
		// Wait for Spline badge to be injected, then add our class
		const interval = setInterval(() => {
			const badge = document.querySelector('div[spline-badge]');
			if (badge) {
				badge.classList.add(showBadge ? 'spline-badge-show' : 'spline-badge-hide');
				badge.classList.remove(showBadge ? 'spline-badge-hide' : 'spline-badge-show');
			}
			// Remove the Spline logo if present
			const logo = document.querySelector('a#logo');
			if (logo) {
				logo.remove();
			}
		}, 200);
		return () => clearInterval(interval);
	}, [showBadge]);

	return (
		<>
			{/* Animated Neon Background */}
			<div className="bg-animated-neon">
				<div className="neon-line line1"></div>
				<div className="neon-line line2"></div>
				<div className="neon-line line3"></div>
				<div className="neon-line line4"></div>
				<div className="neon-line line5"></div>
			</div>

			<div className="animated-bg">
				<div className="animated-circle c1"></div>
				<div className="animated-circle c2"></div>
				<div className="animated-circle c3"></div>
			</div>
			<Head>
				<title>AI Career Counsellor</title>
				<meta
					name="description"
					content="Transforming careers Through Innovation"
				/>
				<link
					rel="icon"
					href="/favicon.ico"
				/>
			</Head>
			<Script
				type="module"
				src="https://unpkg.com/@splinetool/viewer@1.10.32/build/spline-viewer.js"
			/>
			<main className="hero">
				<div className="hero-content">
					<h1 className="hero-title">
						<span className="ai">AI</span> Career
						<br /> Counsellor
					</h1>
					<div className="hero-desc">Transforming careers Through Innovation</div>
					<button className="get-started-btn">Get Started</button>
				</div>
				<div
					className="spline-container"
					ref={splineContainerRef}>
					<spline-viewer
						url="https://prod.spline.design/3eBniBFIfLqZQBXZ/scene.splinecode"
						style={{ width: '100%', height: '100%', background: 'transparent' }}></spline-viewer>
				</div>
			</main>
		</>
	);
}
