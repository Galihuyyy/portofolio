import { useEffect, useState } from "react";

export const BubbleChat = (props) => {

    const {children, bgColor = "bg-orange-600", cursorColor = "text-orange-600", direction = "top",
      aos = "", aosDuration ="", aosDelay = ""
    } = props

  return (
    <div data-aos={aos} data-aos-duration={aosDuration} data-aos-delay={aosDelay} className={`px-3 py-2 rounded-lg ${bgColor} text-neutral-700 relative`}>
        <h1 className="font-semibold text-neutral-800">{children}</h1>
        <i className={`fa fa-location-arrow ${cursorColor} text-2xl absolute 
        ${direction == "top" ? ' -top-5 -left-5 -rotate-90' : 
          direction =="right" ? ' -top-5 -right-5' : direction == 'bottom' ? ' -bottom-5 -right-5 rotate-90' : '-bottom-5 -left-5 rotate-180'}`}></i>
    </div>
  )
}
