document.addEventListener("DOMContentLoaded",function()
{
    try {
        const containerEle = document.querySelector(".top-rightnav");
        if(containerEle && window.innerWidth <= 1366)
        {
            const isEdge = /Edg/.test(navigator.userAgent);
            if(isEdge)
            {
                containerEle.style.width="63.14%";
            }
        }
    } catch (error) {
        
    }
})