import React, { useState } from 'react'
import ChromaGrid from '../../components/fragments/ChromeGrid/ChromaGrid'


import ProjectModal from '../../components/layouts/ProjectModal'
import { listProject } from './ListProject'

const ProjectV2 = () => {

	const [selectedProject, setSelectedProject] = useState(null);

	const handleProjectClick = (project) => {
		setSelectedProject(project);
	};

	const handleCloseModal = () => {
		setSelectedProject(null);
	};
	// -------------------------

	return (
		<div className="w-full min-h-fit">
			<div className="proyek mt-12 py-10 text-gray-300 bg-transparent" id="project" data-aos="fade-up" data-aos-duration="1000">
				<h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000">Project</h1>
				<p className="text-base/loose text-center opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300">Showcasing a selection of projects that reflect my skills, creativity, and passion for building meaningful digital experiences.</p>
				<div className="proyek-box mt-14" >
					<div style={{ height: 'auto', position: 'relative' }} data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400" >
						<ChromaGrid
							items={listProject}
							onItemClick={handleProjectClick} // Kirim fungsi untuk handle klik
							radius={500}
							damping={0.45}
							fadeOut={0.6}
							ease="power3.out"
						/>
					</div>
				</div>
			</div>

			<ProjectModal
				isOpen={!!selectedProject}
				onClose={handleCloseModal}
				project={selectedProject}></ProjectModal>
		</div>
	)
}

export default ProjectV2