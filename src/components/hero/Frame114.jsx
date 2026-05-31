import heroImage from "../../assets/hero.svg"
import some from "../../assets/some.svg"
import some2 from "../../assets/some2.svg"
export default function Frame114() {
    return (
        <div className="mr-[100px]">
            <div className="relative z-10 ">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,#00B4FD,#003ACE)] opacity-50 blur-[100px] z-[-20]"> </div>
                <img src={heroImage} alt="Hero Logo" width="350" height="260" />

                <img src={some2} width="250" height="170" className="absolute bottom-1/8 -translate-x-1/2 z-100" />
                <img src={some} width="280" height="200" className="absolute top-1/50 translate-x-3/4  z-100" />
            </div>
        </div>

    );
}