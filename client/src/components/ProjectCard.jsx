/** @format */
import { ArrowUpRight, Layers } from "lucide-react";

const ProjectCard = ({ project }) => {
	return (
		<article className="group h-full p-7 bg-gradient-to-b from-[#0d1a2d]/80 to-[#0a1424]/90 border border-cyan-300/10 hover:border-cyan-400/30 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)] transition-all duration-300 flex flex-col justify-between">
			<div className="space-y-4">
				<div className="flex items-center justify-between gap-3">
					<span className="inline-flex items-center gap-1.5 px-3 py-1  bg-[#2de2e6]/[0.06] border border-cyan-400/15 font-mono text-xs uppercase tracking-wider text-[#7cf6ff]">
						<Layers className="w-3 h-3" />
						{project.title}
					</span>
				</div>

				<h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-[#7cf6ff] transition-colors">{project.title}</h3>
				<p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>
			</div>

			<div className="pt-6 mt-6 border-t border-cyan-300/10 flex flex-wrap items-center justify-between gap-4">
				<div className="flex flex-wrap gap-2">
					{project.technologies.map((tech) => (
						<span
							key={tech}
							className="px-2.5 py-1  text-xs font-mono text-slate-200 bg-white/[0.04] border border-cyan-300/10"
						>
							{tech}
						</span>
					))}
				</div>
				<a
					href="#contact"
					className="inline-flex items-center gap-1 text-xs font-semibold text-[#2de2e6] hover:text-[#7cf6ff] transition-colors"
				>
					Build something similar
					<ArrowUpRight className="w-3.5 h-3.5" />
				</a>
			</div>
		</article>
	);
};

export default ProjectCard;
