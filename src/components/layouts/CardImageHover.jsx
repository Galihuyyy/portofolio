const CardImageHover = ({ data }) => {
	
	const shadowMap = {
		white: "shadow-white",
		black: "shadow-black",
		blue: "shadow-blue-800",
		purple: "shadow-purple-800",
	};

	const shadowClass = shadowMap[data.color] || "shadow-gray-800";

	return (
		<div className={`group relative w-full rounded-xl hover:shadow-xl ${shadowClass}`}>
			<img src={data.backgroundImage} alt={data.alt || "background"} />

			<div className="absolute top-0 left-0 w-full h-full rounded-xl flex flex-col gap-y-2 items-center justify-center text-center text-white text-xl font-bold bg-black/75 py-2 opacity-0 group-hover:opacity-100 transition duration-300">
				<img src={data.logo} alt="logo" width={data.size || 60} />
				<p className="text-sm font-medium">{data.deskripsi}</p>

			</div>
		</div>
	);
};

export default CardImageHover;
