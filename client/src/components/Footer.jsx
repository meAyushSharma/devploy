import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
const Footer = () => {
    return (
        <div className="grid sm:flex items-center justify-between p-2 bg-gradient-to-r from-violet-950 to-pink-500 text-white md:px-5 sm:px-3 px-2 sm:text-base text-xs">
            <div className="grid gap-1">
                <div className="text-sm">© 2025, Kishan Kumar Gupta</div>
                <div className="text-xs">
                    For details visit <a href="https://github.com/Kish-an-gupta/devlift" target="_blank" rel="noopener noreferrer" className="underline dotted">github.com/Kish-an-gupta/devlift</a>
                </div>
                <div className="text-xs">Avatars and images used are designed by <a href="http://www.freepik.com/" className="underline" target="_blank">Freepik</a></div>
            </div>
            <div className="flex gap-4 sm:text-2xl text-xl justify-center mt-2">
                {/* <a href="https://github.com/Kish-an-gupta" target="_blank" className=""><FaGithub /></a> */}
                <a href="https://www.linkedin.com/in/kishan-kumar-gupta-41a375294" target="_blank"><FaLinkedin /></a>
            </div>
        </div>
    )
}

export default Footer;