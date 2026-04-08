import React from "react";
import Background from "../assets/backgroundImage.png";
import MarvelLogo from "../assets/marvelLogo.svg";
import { Calendar, Clock } from "lucide-react";
import { Link } from "react-router-dom";
const HeroSection = () => {
  return (
    <>
      <div
        className="h-screen w-screen bg-cover bg-center  "
        style={{ backgroundImage: `url(${Background})` }} >
        
        <div className=" gap-4 grid  ml-[200px] pt-[100px] " >
          <img src={MarvelLogo} alt="marvelLogo" />
          <h1 className="text-6xl bold ">
            Guardians <br /> of the Galaxy
          </h1>
          <div className="flex gap-6">
            <span>Actiion| Adeventure | Sci-Fi</span>
            <div className="flex items-center gap-2">
              <Calendar size={24} />
              <span>2026</span>
            </div> 
            <div className="flex items-center gap-2">
              <Clock size={24} />
              <span>2h18mn</span>
            </div>

          </div>
             <span >In a post-apocalyptic world where cities ride on wheels and<br/> consume each other to survive, two people meet in London and <br/>try to stop a conspiracy.</span>
             <Link to='/movie'> 
                         <button  className="bg-red-400 w-40 h-8 rounded-3xl   ">Explore Movies → </button>

             </Link>
        </div>

      </div>
    </>
  );
};

export default HeroSection;
