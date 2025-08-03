import { useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/autoplay"

type CarouselProps = {
	images: string[]
	move?: "next" | "prev" // not needed with Swiper autoplay, but kept for parity
	delay?: number
}

function VerticalCarousel({ images, delay = 3000 }: CarouselProps) {
	const swiperRef = useRef<any>(null)

	return (
		<Swiper
			modules={[Autoplay]}
			direction={"vertical"}
			slidesPerView={5}
			spaceBetween={44}
			loop={true}
			autoplay={{
				delay,
				disableOnInteraction: false,
			}}
			onSwiper={(swiper) => {
				swiperRef.current = swiper
			}}
			style={{
				height: `${(176 + 5) * 5 - 5}px`, // = 875px
			}}
			className="rounded-lg"
		>
			{images.map((image, index) => (
				<SwiperSlide key={index} className="flex items-center justify-center">
					<img src={image} alt="" className="w-44 h-44 object-cover rounded-md" />
				</SwiperSlide>
			))}
		</Swiper>
	)
}

export default VerticalCarousel