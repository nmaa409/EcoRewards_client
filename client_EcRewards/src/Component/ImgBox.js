import React, { useEffect, useState } from "react";
import box1 from "./box1.jpg";
import box2 from "./box2.jpg";
import box3 from "./box3.jpg";
import box4 from "./box4.jpg";

const images = [box1, box2, box3 , box4]; // مصفوفة الصور // مصفوفة الصور

const DynamicBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000); // تغيير الصورة كل 3 ثوانٍ

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container-fluid d-flex align-items-center justify-content-center">
      <div 
        className="image-box rounded-3 overflow-hidden shadow-lg" 
        style={{ width: "1500px", height: "400px", position: "relative" }}
      >
        {images.map((image, index) => (
          <img 
            key={index} 
            src={image} 
            className="dynamic-image" 
            alt="Changing Visuals" 
            style={{ 
              width: "100%", 
              height: "100%", 
              objectFit: "cover", 
              position: "absolute", 
              left: 0, 
              top: 0, 
              opacity: currentIndex === index ? 1 : 0, 
              transition: "opacity 1s ease-in-out"
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default DynamicBanner;
