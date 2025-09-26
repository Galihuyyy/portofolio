import React from 'react'
import Container from '../../components/layouts/Container'
import CardImageHover from '../../components/layouts/CardImageHover'

// renanglestari
import renanglestari from "../../assets/images/project/renanglestari/renanglestari.png"
import logokrl from "../../assets/images/project/renanglestari/logo_krl.png"

// mitranet
import mitranet from "../../assets/images/project/mitranet/mitranet.png"
import logomitranet from "../../assets/images/project/mitranet/logo.png"

import pufybouquet from "../../assets/images/project/pufybouquet/pufybouquet.png"
import logopufy from "../../assets/images/project/pufybouquet/pufy-logo.jpg"

const Project = () => {
  return (
    <div className="w-full min-h-svh bg-black" id="project">
		<Container>
            <div className="w-full py-14 bg-black text-gray-200 flex flex-col md:gap-y-6 md:gap-x-20">
				<header className='col-span-3 mb-12'>
					<h1 className='text-5xl font-semibold'>My Project Showcase</h1>
				</header>
				<main className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-12'>
					<a href="https://renanglestari.my.id" target='_blank'>
						<CardImageHover data={{ backgroundImage:renanglestari, logo:logokrl, deskripsi:"lorem ipsum dolor sit amet yur koji juki do fursiko kolipsum usida", color:"blue" }}/>
					</a>
					<a href="#">
						<CardImageHover data={{ backgroundImage:mitranet, logo:logomitranet, size:144, deskripsi:"lorem ipsum dolor sit amet yur koji juki do fursiko kolipsum usida", color:"white" }}/>
					</a>
					<a href="#">
						<CardImageHover data={{ backgroundImage:pufybouquet, logo:logopufy, size:144, deskripsi:"lorem ipsum dolor sit amet yur koji juki do fursiko kolipsum usida", color:"purple" }}/>
					</a>
				</main>
			</div>
		</Container>
	</div>
  )
}

export default Project