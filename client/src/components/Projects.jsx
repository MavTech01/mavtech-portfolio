/** @format */
import Reveal from "./Reveal";
import { useEffect, useState } from "react";
import axios from "axios";

import ProjectCard from "./ProjectCard";

export default function Projects() {
	const [projects, setProjects] = useState([]);
	useEffect(() => {
		const fetchProjects = async () => {
			try {
				const response = await axios.get("http://localhost:5000/api/projects");

				setProjects(response.data.data);
			} catch (error) {
				console.error("Error fetching projects:", error);

				return;
			}
		};

		fetchProjects();
	}, []);

	return (
		<section
			id="work"
			className="py-16 sm:py-24 lg:py-28 scroll-mt-20"
		>
			<div className="max-w-[1400px] mx-auto px-5 sm:px-8">
				<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
					<Reveal className="space-y-3 max-w-2xl">
						<div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-[#2de2e6]">
							<span className="w-5 h-px bg-gradient-to-r from-[#2de2e6] to-[#3ef0a5]" />
							Featured Projects
						</div>
						<h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl 2xl:text-[3.5rem] tracking-[-0.03em] text-white">
							Real products. <span className="text-slate-400">Real impact.</span>
						</h2>
					</Reveal>
					<Reveal delay={120}>
						<p className="text-sm sm:text-base text-slate-400 max-w-sm leading-relaxed">A selection of websites and platforms built to solve practical business needs.</p>
					</Reveal>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{projects.map((project, index) => (
						<Reveal
							key={project._id}
							delay={index * 90}
							className="h-full"
						>
							<ProjectCard project={project} />
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}
