let imageBox=document.querySelector('.image .show-img');
let myPhoto=document.getElementById('image');
let upload=document.getElementById('upload');
let myCanvas=document.querySelector('canvas')
let ctx=myCanvas.getContext("2d")

let saturate=document.getElementById('saturate');
let contrast=document.getElementById('contrast');
let brightness=document.getElementById('brightness');
let sepia=document.getElementById('sepia');
let grayscale=document.getElementById('grayscale');
let blur=document.getElementById('blur');
let hue=document.getElementById('hue');
let invert=document.getElementById('invert');

let download=document.getElementById('download');
let reset=document.getElementById('reset');

window.onload=function(){
    download.style.display='none';
    reset.style.display='none';
    imageBox.style.display='none';
}
upload.addEventListener('change',function(){
    resetALL();
    download.style.display='block';
    reset.style.display='block';
    imageBox.style.display='block';
    let reader=new FileReader();
    reader.readAsDataURL(this.files[0]);
    reader.onload=function(){
        myPhoto.src=reader.result;
    }
    myPhoto.onload=function(){
        myCanvas.width=myPhoto.naturalWidth;
        myCanvas.height=myPhoto.naturalHeight;
        ctx.drawImage(myPhoto,0,0,myCanvas.width,myCanvas.height);
        myPhoto.style.display='none';
    }
})
let filters=document.querySelectorAll('.filters ul li input');
filters.forEach(filter=>{
    filter.addEventListener('input',function(){
        ctx.filter=`
            saturate(${saturate.value}%)
            contrast(${contrast.value}%)
            brightness(${brightness.value}%)
            sepia(${sepia.value}%)
            grayscale(${grayscale.value})
            blur(${blur.value}px)
            Hue-rotate(${hue.value}deg)
            invert(${invert.value}%)
        `
        ctx.drawImage(myPhoto,0,0,myCanvas.width,myCanvas.height);
    });
});

function resetALL(){
    saturate.value=100;
    contrast.value=100;
    brightness.value=100;
    sepia.value=0;
    grayscale.value=0;
    blur.value=0;
    hue.value=0;
    invert.value=0;
    myPhoto.style.filter='none'
}
download.onclick=function(){
    download.href=myCanvas.toDataURL('image/jpeg');
}