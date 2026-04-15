try {
    iconCoreTabs();
} catch (error) {
    
}

export function iconCoreTabs() {
    
    var iconsEle = document.querySelectorAll(".cmp-tabs__tab .tab-text .icon");
    
    const classMap = {};
    
    try {
        iconsEle?.forEach((icon) => {
            var iconClassName = icon.className;
    
            if (iconClassName.includes('=')) {
    
                var code = iconClassName.split("=")[1];
            
                var iconCss = iconClassName.split("=")[0].split(" ")[1];
            
                if (!classMap[code]) {
            
                    var style = document.createElement('style');
                    style.type = 'text/css';
                    style.innerHTML = `.${iconCss}:before { content: "${code}"; }`;
                    document.getElementsByTagName('head')[0].appendChild(style);
                    classMap[code] = true;
                }
                icon.className = iconClassName.split("=")[0];
            }
        })
        
    } catch (error) {
        console.log(error)
    }
}

