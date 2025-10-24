
// .widthLessScrollBar
// This function calculate the width scroll bar and set it on css variable
const getScrollBarWidth = () => innerWidth - document.documentElement.clientWidth
document.documentElement.style.setProperty('--js-width-scroll-bar',getScrollBarWidth())