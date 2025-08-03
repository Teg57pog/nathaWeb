import "keen-slider/keen-slider.min.css"
import Carousel from "../components/VerticalCarousel"
import Confetti from "../components/Confetti"
import { carouselImages } from "../data/carouselImages"
import '../main.css'

const mid = Math.ceil(carouselImages.length / 2)

export default function Main() {
    return (
        <div className="bodyBackground">
            <div className="w-3/4 flex flex-col items-center justify-center mx-auto">
                {/* <Confetti /> */}
                <Carousel images={carouselImages.slice(0, mid)} />
                {/* <Carousel images={carouselImages.slice(mid)} /> */}
                {/* <Carousel images={images} move="prev"/> */}
            </div>
        </div>
    )
}