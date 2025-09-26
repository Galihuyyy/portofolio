const ExperienceList = ({ data }) => {
	return (
		<li className="flex justify-between">
			<div>
				<h1 className="font-bold">{data.title}</h1>
				<h2 className="font-semibold text-sm text-neutral-500">{data.deskripsi}</h2>
			</div>
			<p className="text-sm text-neutral-500 font-semibold">{data.year}</p>
		</li>
	);
};

export default ExperienceList;
