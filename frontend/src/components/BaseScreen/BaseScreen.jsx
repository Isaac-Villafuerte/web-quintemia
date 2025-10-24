// | This componenten is for normalize the window application

import { useEffect } from 'react';
import './_baseScreen.scss';

const BaseScreen = () => {

  useEffect(()=>{
    // .widthLessScrollBar
    // This function calculate the width scroll bar and set it on css variable
    const getScrollBarWidth = () => innerWidth - document.documentElement.clientWidth
    document.documentElement.style.setProperty('--js-width-scroll-bar',getScrollBarWidth())

    // This function is for use new css viewports units svh svw dvh dvw lvh lvw
    // The samsung, huawei and another browser can´t support this new css units at 01/01/2024
    // So this function uptade css variables to set the viewport size for this cases
    function setHeight(){
      const currentHeight = window.innerHeight;
      document.documentElement.style.setProperty('--dinamicHeight',currentHeight+"px");
    }
    // let userAgent = navigator.userAgent;
    // if(userAgent.includes("Huawei") || userAgent.includes("SamsungBrowser") || userAgent.includes("SAMSUNG") || userAgent.includes("Samsung")) {
    //   window.addEventListener("resize", setHeight);
    //   setHeight();
    // }

    window.addEventListener("resize", setHeight);
    setHeight();
  },[])
  
  return(
    <></>
  )
}
export default BaseScreen;