import "keen-slider/keen-slider.min.css"
import { useKeenSlider } from "keen-slider/react"
import testImage from "./assets/images/carousel/test.png"
import testImage2 from "./assets/images/carousel/test2.png"
import { useEffect, useRef } from "react"
import { KeenSliderInstance } from "keen-slider"

type CarouselProps = {
	images: string[],
	move?: "next" | "prev",
	delay?: number
}

function Carousel({ images, move = "next", delay = 3000}: CarouselProps) {
	const sliderRef = useRef<KeenSliderInstance | null>(null)

	const [sliderInstanceRef, slider] = useKeenSlider({
		loop: true,
		slides: {
			perView: 5,
			spacing: 10,
		},
		created(slider) {
			sliderRef.current = slider
		},
	})

	// Autoplay loop
	useEffect(() => {
		if (!sliderRef.current) return
		let interval = setInterval(() => {
			sliderRef.current?.[move]()
		}, delay)
		return () => clearInterval(interval)
	}, [])

	return (
		<div ref={sliderInstanceRef} className="keen-slider">
			{images.map((image, index) => (
				<div className="keen-slider__slide" key={index}>
					<img src={image} alt="" className="w-full h-auto rounded-md" />
				</div>
			))}
		</div>
	)
}

export default Carousel
