import React from 'react'
import Container from '../../components/layouts/Container'
import ExperienceList from './components/ExperienceList'
import ShinyText from '../../components/fragments/ShinyText/ShinyText'
import { experience } from './Experience'

const AboutMe = () => {
    return (
        <div id='about_me' className="w-full h-auto bg-black">
            <Container>
                <div className="w-full py-14 bg-black text-gray-200 grid grid-cols-1 md:grid-cols-2 md:gap-y-6 md:gap-x-20">
                    <div id='perkenalan' data-aos="fade-down" data-aos-duration="500" className='w-full py-12 max-lg:text-center md:col-span-2'>
                        <h2 className='font-bold text-xl text-neutral-500 mb-2'>😎Hello Everyone!</h2>
                        <h1 className='text-5xl font-bold leading-15'>
                            <ShinyText
                                text={'My name is Galih Putra Pratama.'}
                                disabled={false}
                                speed={3}
                                className="opacity-50"
                            />
                            <br />
                            I'am an Indonesian website developer based in Pasuruan.
                        </h1>
                    </div>

                    <div id="deskripsi" data-aos="fade-right" data-aos-duration="500" className='w-full mb-12 max-md:text-center'>
                        <h1 className='text-2xl font-bold text-neutral-600 pe-6'>
                            Web developer with a primary <span className="text-gray-200">focus on backend.</span> Building efficient, scalable, and easy-to-integrate systems. Believes that a <span className="text-gray-200"> clean and structured backend is the foundation </span> of a solid user experience.
                            <br />
                        </h1>
                        <p className='font-semibold text-sm mt-5 text-neutral-500'>Exploring the synergy between code, design, and logic.</p>
                    </div>

                    <div id="experience" data-aos="fade-right" data-aos-duration="500" data-aos-delay="200" className='w-full'>
                        <h1 className='font-bold mb-5 max-md:text-center'>Experience</h1>
                        <ul className='h-50 overflow-auto flex flex-col gap-y-6 mb-6'>
                            {experience.map((exp, index) => <ExperienceList key={index} data={exp} />)}
                            {/* <ExperienceList data={{ title: "Harisenin", deskripsi: "Bootcamp simulasi kerja Full-Stack Web Developer", year: "2024" }} />
                            <ExperienceList data={{ title: "LKS SMK", deskripsi: "LKS Web Technologies Tingkat Kabupaten", year: "2024" }} />
                            <ExperienceList data={{ title: "UBIG", deskripsi: "Bootcamp LKS SMK 2025", year: "2024" }} />
                            <ExperienceList data={{ title: "LKS SMK", deskripsi: "LKS Web Technologies Tingkat Provinsi", year: "2025" }} />
                            <ExperienceList data={{ title: "FLOO ID Internship", deskripsi: "Magang di PT. FLOO INTEGRA DIGITAL [ Sidoarjo ]", year: "2025" }} /> */}
                        </ul>
                        <p className="text-neutral-500 text-sm font-semibold max-md:text-center">Feel free to <span className='text-gray-200'>drop me a line</span> or check my <a target='_blank' href='https://www.instagram.com/gleesparkle_/' className="text-gray-200"> Instagram</a></p>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default AboutMe