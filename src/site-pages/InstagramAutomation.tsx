"use client";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check, MessageCircleMore, MessageSquareText, Users, Instagram, Sparkles, Store, Briefcase } from "lucide-react";
import heroImage from "@/assets/instagram-automation/chatb instagram banner.jpg";
import instagramBusinessImage from "@/assets/instagram-automation/chatb instagram business.jpg";

const whatYouCanAutomate = [
	{
		icon: MessageSquareText,
		title: "1) Instagram DM Automation",
		points: [
			"Instant replies for common questions (price, stock, delivery, location, timings)",
			"Keyword-based automation (e.g., “price”, “catalog”, “offer”, “track”)",
			"Lead capture flow (name, phone, city, requirement)",
			"Smart handoff to a human agent when needed",
		],
	},
	{
		icon: MessageCircleMore,
		title: "2) Instagram Comment Reply Automation (Public + Private)",
		points: [
			"A) Public replies to comments (under the post)",
			"When someone comments on your post/reel, Chatb can automatically reply publicly:",
			"“Thanks! Check your DM ✅”",
			"“Yes, available. Sending details now.”",
			"“DMing the price & link.”",
			"This keeps your comment section active and improves trust/social proof.",
			"B) Private replies (DM) to commenters (best for conversions)",
			"Chatb can automatically send a private DM to a person who commented on your post/reel/ad—so you can deliver:",
			"Product link / catalog",
			"Price + variants",
			"Coupon code / offer",
			"Lead form (name, phone, location)",
			"“Buy now” / “Get quote” next step",
			"Meta supports sending private replies to Instagram comments for professional accounts.",
			"C) Reply to comment threads (reply to a comment)",
			"If you need to reply inside the comment thread (for normal comment replies), Instagram provides a comment replies endpoint.",
		],
	},
	{
		icon: Users,
		title: "3) Lead CRM (Auto-created from DMs + Comments)",
		points: [
			"Every DM or comment-triggered conversation can become a lead:",
			"Pipeline stages: New → Contacted → Quoted → Won/Lost",
			"Assign to team members",
			"Follow-up reminders so leads don’t go cold",
		],
	},
	{
		icon: Instagram,
		title: "4) Shared Team Inbox",
		points: [
			"One Instagram inbox for multiple staff",
			"Assign chats, add internal notes",
			"Track status: open / pending / closed",
		],
	},
	{
		icon: Sparkles,
		title: "5) Product Sharing (Optional)",
		points: ["Share product details in supported formats (where applicable), like product templates."],
	},
];

const examples = [
	{
		icon: Store,
		title: "Ecommerce / D2C",
		points: [
			"Comment: “price?” → Auto reply: “DMing details ✅” + DM sends price + link",
			"DM: “COD?” → Auto answer + capture delivery pincode/city",
			"DM: “track order” → ask order ID → send status",
		],
	},
	{
		icon: Briefcase,
		title: "Offline Stores",
		points: [
			"Comment: “available?” → DM: stock + store address + directions",
			"DM: “reserve” → capture name/phone → assign staff",
		],
	},
	{
		icon: Users,
		title: "Services",
		points: [
			"Comment: “fees?” → DM: packages + booking link",
			"DM: appointment booking flow + reminders",
		],
	},
];

const requirements = [
	"Instagram Professional account (Business/Creator)",
	"Connected to Meta business setup / permissions",
	"Webhooks can be used to receive events for automation.",
];

const faqItems = [
	{
		question: "Can Chatb auto-DM people who comment?",
		answer: "Yes — Chatb can send private replies to commenters (professional accounts).",
	},
	{
		question: "Can Chatb reply publicly under the comment?",
		answer: "Yes — comment replies are supported via Instagram’s comment reply endpoints.",
	},
];

const openDemo = () => window.open("https://dashboard.chatb.app/", "_blank");

export default function InstagramAutomation() {
	const commentAutomation = whatYouCanAutomate.find((item) => item.title.includes("Comment Reply Automation"));
	const otherAutomation = whatYouCanAutomate.filter((item) => !item.title.includes("Comment Reply Automation"));

	const aIndex = commentAutomation ? commentAutomation.points.findIndex((point) => point.startsWith("A)")) : -1;
	const bIndex = commentAutomation ? commentAutomation.points.findIndex((point) => point.startsWith("B)")) : -1;
	const cIndex = commentAutomation ? commentAutomation.points.findIndex((point) => point.startsWith("C)")) : -1;

	const publicPoints = commentAutomation && aIndex !== -1 && bIndex !== -1 ? commentAutomation.points.slice(aIndex + 1, bIndex) : [];
	const privatePoints = commentAutomation && bIndex !== -1 && cIndex !== -1 ? commentAutomation.points.slice(bIndex + 1, cIndex) : [];
	const threadPoints = commentAutomation && cIndex !== -1 ? commentAutomation.points.slice(cIndex + 1) : [];

	return (
		<div className="min-h-screen bg-background">
			<Header />

			<section className="pt-24 pb-16 relative overflow-hidden">
				<div className="absolute inset-0">
					<img src={heroImage.src} alt="Chatb Instagram banner" className="w-full h-full object-cover" />
					<div className="absolute inset-0 bg-black/60" />
				</div>
				<div className="container mx-auto px-6 relative z-10">
					<div className="max-w-3xl text-white">
						<p className="text-primary font-semibold mb-3">Instagram Automation on Chatb</p>
						<h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
							Automate DMs + Comment Replies. Capture leads. Follow up. Close faster.
						</h1>
						<p className="text-lg md:text-xl text-white/90 mb-8">
							People don’t just DM you on Instagram — they also comment “price?”, “link?”, “details”, “available?”.
							Chatb automates both Instagram DMs and comment replies, so you never miss a buyer signal and every
							enquiry becomes a tracked lead.
						</p>
						<div className="flex flex-col sm:flex-row gap-4">
							<Button size="lg" className="pulse-glow px-8 text-base" onClick={openDemo}>
								Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
							</Button>
							<Button size="lg" variant="outline" className="px-8 text-base border-white text-white hover:bg-white/10" onClick={openDemo}>
								Start Free
							</Button>
						</div>
					</div>
				</div>
			</section>

			<section className="py-16">
				<div className="container mx-auto px-6">
					<div className="text-center max-w-4xl mx-auto mb-10">
						<p className="text-primary font-semibold mb-3">What you can automate with Chatb</p>
						<h2 className="text-3xl md:text-4xl font-bold mb-3">Instagram DM + Comment automation in one system</h2>
						<p className="text-muted-foreground">
							Capture enquiries from DMs and comments, route them into CRM, and move leads to your sales team faster.
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-6">
						{otherAutomation.slice(0, 2).map((item) => (
							<div key={item.title} className="glass-card p-6 h-full border-primary/20">
								<div className="w-11 h-11 rounded-lg bg-primary/15 flex items-center justify-center mb-4">
									<item.icon className="w-5 h-5 text-primary" />
								</div>
								<h2 className="text-xl font-semibold mb-4">{item.title}</h2>
								<ul className="space-y-3">
									{item.points.map((point) => (
										<li key={point} className="flex items-start gap-3 text-muted-foreground">
											<Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
											<span>{point}</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>

					{commentAutomation && (
						<div className="glass-card p-6 md:p-8 max-w-6xl mx-auto mb-6 border-primary/30">
							<div className="flex items-start gap-4 mb-6">
								<div className="w-11 h-11 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0">
									<commentAutomation.icon className="w-5 h-5 text-primary" />
								</div>
								<div>
									<h2 className="text-xl md:text-2xl font-semibold mb-2">{commentAutomation.title}</h2>
									<p className="text-muted-foreground">
										Handle public trust-building replies and private conversion-focused DMs automatically.
									</p>
								</div>
							</div>

							<div className="grid md:grid-cols-3 gap-4">
								<div className="rounded-xl border border-border bg-background/50 p-4">
									<h3 className="font-semibold mb-3">A) Public replies to comments</h3>
									<ul className="space-y-2">
										{publicPoints.map((point) => (
											<li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
												<Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
												<span>{point}</span>
											</li>
										))}
									</ul>
								</div>

								<div className="rounded-xl border border-border bg-background/50 p-4">
									<h3 className="font-semibold mb-3">B) Private replies (DM)</h3>
									<ul className="space-y-2">
										{privatePoints.map((point) => (
											<li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
												<Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
												<span>{point}</span>
											</li>
										))}
									</ul>
								</div>

								<div className="rounded-xl border border-border bg-background/50 p-4">
									<h3 className="font-semibold mb-3">C) Reply to comment threads</h3>
									<ul className="space-y-2">
										{threadPoints.map((point) => (
											<li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
												<Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
												<span>{point}</span>
											</li>
										))}
									</ul>
								</div>
							</div>
						</div>
					)}

					<div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
						{otherAutomation.slice(2).map((item) => (
							<div key={item.title} className="glass-card p-6 h-full">
								<div className="w-11 h-11 rounded-lg bg-primary/15 flex items-center justify-center mb-4">
									<item.icon className="w-5 h-5 text-primary" />
								</div>
								<h2 className="text-xl font-semibold mb-4">{item.title}</h2>
								<ul className="space-y-3">
									{item.points.map((point) => (
										<li key={point} className="flex items-start gap-3 text-muted-foreground">
											<Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
											<span>{point}</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="py-8">
				<div className="container mx-auto px-6">
					<div className="max-w-6xl mx-auto glass-card p-3 md:p-4">
						<div className="rounded-xl overflow-hidden border border-border/60 relative">
							<img src={instagramBusinessImage.src} alt="Chatb Instagram business" className="w-full h-full object-cover" />
							<div className="absolute inset-0 p-5 md:p-8 flex items-center">
								<div className="max-w-2xl text-left">
									<h2 className="text-[#015e47] text-2xl md:text-4xl font-bold leading-tight mb-3">
										<span className="block">Don’t Miss Your</span>
										<span className="block">Instagram Customers</span>
									</h2>
									<p className="text-[#317766] text-base md:text-lg">Every comment, DM, and story reply is a potential sale.</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="py-16">
				<div className="container mx-auto px-6">
					<div className="text-center max-w-3xl mx-auto mb-10">
						<p className="text-primary font-semibold mb-3">Examples (so users instantly “get it”)</p>
					</div>

					<div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
						{examples.map((example) => (
							<div key={example.title} className="glass-card p-6">
								<div className="w-11 h-11 rounded-lg bg-primary/15 flex items-center justify-center mb-4">
									<example.icon className="w-5 h-5 text-primary" />
								</div>
								<h2 className="text-xl font-semibold mb-4">{example.title}</h2>
								<ul className="space-y-3">
									{example.points.map((point) => (
										<li key={point} className="flex items-start gap-3 text-muted-foreground">
											<Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
											<span>{point}</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="py-16">
				<div className="container mx-auto px-6">
					<div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
						<div className="glass-card p-8">
							<h2 className="text-2xl md:text-3xl font-bold mb-4">Setup requirements (simple, official)</h2>
							<p className="text-muted-foreground mb-5">
								Chatb uses official Meta/Instagram messaging capabilities. Typically you need:
							</p>
							<ul className="space-y-3">
								{requirements.map((item) => (
									<li key={item} className="flex items-start gap-3 text-muted-foreground">
										<Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
										<span>{item}</span>
									</li>
								))}
							</ul>
						</div>

						<div className="glass-card p-8">
							<h2 className="text-2xl md:text-3xl font-bold mb-4">FAQ</h2>
							<div className="space-y-5">
								{faqItems.map((item) => (
									<div key={item.question}>
										<h3 className="font-semibold mb-2">{item.question}</h3>
										<p className="text-muted-foreground">{item.answer}</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="py-20">
				<div className="container mx-auto px-6">
					<div className="glass-card max-w-4xl mx-auto p-10 md:p-12 text-center border-primary/30">
						<p className="text-primary font-semibold mb-3">Final CTA</p>
						<h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to automate Instagram like a sales system?</h2>
						<p className="text-muted-foreground mb-8 max-w-3xl mx-auto">
							Automate DMs + Comment Replies, capture every enquiry into CRM, and let your team close faster with
							Chatb.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<Button size="lg" className="pulse-glow px-8 text-base" onClick={openDemo}>
								Book a Demo <ArrowRight className="w-4 h-4 ml-2" />
							</Button>
							<Button size="lg" variant="outline" className="px-8 text-base" onClick={openDemo}>
								Start Free
							</Button>
						</div>
					</div>
				</div>
			</section>

			<Footer />
		</div>
	);
}

