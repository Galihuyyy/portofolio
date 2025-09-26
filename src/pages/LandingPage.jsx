import { BubbleChat } from "../components/fragments/BubbleChat"
import Container from "../components/layouts/Container"
import profile from "../assets/images/profile-4.jpg"

export const LandingPage = () => {

  return (
    <div className="w-full h-fit" id="home">
        <Container isLandingPage="true">
            <div className="w-full py-12 text-neutral-300 flex flex-col items-center relative">

                <div data-aos="fade" data-aos-duration="500" data-aos-delay="500" id="pigura" className="cursor-pointer rounded-lg bg-neutral-800 p-4 border-2 border-neutral-700 shadow-[3px_2px_23px_rgba(0,0,0,.5)] relative">
                    <div className="w-28 aspect-square">
                        <img src={profile}
                            className="w-full h-full object-cover rounded-lg" 
                        />
                    </div>
                    <div className="absolute sm:top-3/3 sm:-left-60 top-46 -left-20">
                        <a href="https://github.com/Galihuyyy" target="_blank">
                            <BubbleChat aos="fade-right" aosDuration="500" aosDelay="1000" direction="right" bgColor="bg-orange-600" cursorColor="text-orange-600">Web Developer</BubbleChat>
                        </a>
                    </div>
                    <div className="absolute top-2/3 -right-70 max-sm:hidden">
                        <a href="https://instagram.com/gleesparkle_" target="_blank">
                            <BubbleChat aos="fade-left" aosDuration="500" aosDelay="1000" direction="top" bgColor="bg-gray-300" cursorColor="text-gray-300">Hi, I'm Galih Putra Pratama</BubbleChat>
                        </a>
                    </div>
                </div>

                <div data-aos="fade" data-aos-duration="500" data-aos-delay="1000" className="mt-20">
                    <h1 className="text-6xl md:text-7xl font-semibold text-center">Creative Thinker <br /> and Backend Developer</h1>
                </div>

                <div className="w-2/3 grid grid-cols-1 gap-y-5 lg:grid-cols-2 place-items-center text-center mt-18">
                    <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="1000" className="row">
                        <h1 className="text-xl font-medium text-neutral-600">Contact</h1>
                        <a href="galihputrapratama.dev@gmail.com" className="text-neutral-400 text-lg">galihputrapratama.dev@gmail.com</a>
                    </div>
                    <div data-aos="fade-up" data-aos-duration="500" data-aos-delay="1000" className="row">
                        <h1 className="text-xl font-medium text-neutral-600">Location</h1>
                        <p className="text-neutral-400 text-lg">Indonesia/Remote</p>
                    </div>
                </div>

                {/* <Stack/> */}

            </div>
        </Container>
    </div>
  )
}
