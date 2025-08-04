const flipBtn = document.querySelector('.flip-btn');
const colorCode = document.querySelector('.color-code');
const copyBtn = document.querySelector('.copy-btn');
const toggleMood = document.querySelector('.toggle-mode-btn');
let isHexMood = true;

const getRandomHexcolor = ()=>{
    const hex = `#${Math.floor(Math.random() * 19777215).toString(16)}`
    return hex.padEnd(7,'0');
}
 const getRandomRGBcolor = ()=>{
    const r = Math.floor(Math.random() * 256); 
    const g = Math.floor(Math.random() * 256); 
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})` 
 }

 flipBtn.addEventListener('click',()=>{
    const newColor = isHexMood ? getRandomHexcolor() : getRandomRGBcolor();
    document.body.style.backgroundColor = newColor;
    colorCode.textContent = newColor;
 })

 toggleMood.addEventListener('click',()=>{
    isHexMood = !isHexMood;
    toggleMood.textContent = isHexMood ? "Switch to RGB" : "Switch to HEX";
 })

 copyBtn.addEventListener('click',()=>{
    navigator.clipboard.writeText(colorCode.textContent);
    alert(`copied: ${colorCode.textContent}. paste it in browser tab to check it out. `)
 })