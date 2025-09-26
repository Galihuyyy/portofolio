import Container from '../../components/layouts/Container'
import ShinyText from '../../components/fragments/ShinyText/ShinyText'
import { stack } from './ListStack'

const StackV2 = () => {

	return (
		<Container>
			<div className="tools relative w-full py-12 mt-6 gap-x-10 overflow-hidden text-neutral-300">
				<div data-aos="fade-up">
					<h1 className="text-4xl/snug font-bold mb-4">Tools & Technologies</h1>
				</div>
				<div data-aos="fade-up">
					<p>My Profesional Skills</p>
				</div>
				<div className="tool-box mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
					{stack.map((item, i) => (
						<a key={i} href={item.documentasi} data-aos="fade-up" data-aos-delay={i * 50} className='group flex items-center gap-2  p-3 border border-zinc-600 rounded-md duration-200 hover:bg-zinc-800'>
							<div className="w-14 h-14 bg-zinc-800 p-1 grid place-items-center group-hover:bg-zinc-900 rounded mr-2">
								<img src={item.img} alt={item.title} className='w-10' />
							</div>
							<div>
								<ShinyText
									text={item.title}
									disabled={false}
									speed={3}
									className="text-md font-semibold block"
								/>
								<p className='text-sm opacity-50'>{item.deskripsi}</p>
							</div>
						</a>
					))}
				</div>
			</div>
		</Container>
	)
}

export default StackV2