import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

// document.addEventListener('DOMContentLoaded', function () {
  // Header Start

  // Login Section 
  
  try {
    let headerLoginLinks = document.querySelectorAll(".reg-know-btn a");
    headerLoginLinks?.forEach(function (link) {
      link?.addEventListener('click', function () {
        let linkPosition = link.closest('.mainTabKey');
        let mobileLinkPosition = link.closest('.loginWrapdesktopToggle');
        linkPosition = linkPosition ? linkPosition : mobileLinkPosition;
        linkPosition = linkPosition.querySelector('.btnLogin').innerText.trim().replace(regex, '').toLowerCase();
        let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
        let linkSubPosition = link.closest('.dropdown_list').querySelector('.mainTitle').innerText.trim().replace(regex, '').toLowerCase();
        let linkType = 'link';
        let icidValue = "website_organic_" + 'nav_' + linkPosition + "-" + linkSubPosition + ":" + linkType + ":" + linkName;
        let datalayerParams = {
          "link": link ? link : '',
          "linkPosition": linkPosition ? ("website_organic_" + 'nav_' + linkPosition) : '',
          "linkName": linkName ? linkName : '',
          "linkSubPosition": linkSubPosition ? linkSubPosition : '',
          "linkType": linkType ? linkType : '',
        }
        passDatalayerValue(datalayerParams, icidValue)
      });

    });
      
  } catch (error) {
      console.log(error)
  }

  // Header Level 5
  // let navMenuLFiveLinks = document.querySelectorAll(".leftmenuContent ul li a");
  // navMenuLFiveLinks?.forEach(function (link) {
  //     link?.addEventListener('click', function () {
  //         let linkPosition = link.closest('.level4accountWrapp').previousElementSibling.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
  //         let linkType = 'link';
  //         let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
  //         if (link.querySelector('.bestseller')) {
  //             // linkName = linkName.split('\n');
  //             let linkInnerText = link.querySelector('.bestseller').getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
  //             linkName = (linkName + "_" + linkInnerText).replace(regex, '').toLowerCase();
  //         }else{
  //             linkName = linkName.replace(regex, '').toLowerCase();
  //         }
  //         let icidValue = "website_organic_" + 'nav-' + linkPosition + ":" + linkType + ":" + linkName;
  //         let datalayerParams = {
  //             "link": link ? link : '',
  //             "linkPosition": linkPosition ? linkPosition : '',
  //             "linkName": linkName ? linkName : '',
  //             "linkType": linkType ? linkType : '',
  //         }
  //         passDatalayerValue(datalayerParams, icidValue)
  //     });

  // });
  // Level 2
  try {
    let navLevelTwoLinks = document.querySelectorAll(".navLevel2 .nav_level2_anchor");
    navLevelTwoLinks?.forEach(function (link) {
      if (!link.nextElementSibling) {
        link?.addEventListener('click', function () {
          let linkType = 'link';
          let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
          let icidValue = "website_organic_" + 'nav' + ":" + linkType + ":" + linkName;
          let datalayerParams = {
            "link": link ? link : '',
            "linkName": linkName ? linkName : '',
            "linkType": linkType ? linkType : '',
          }
          passDatalayerValue(datalayerParams, icidValue)
        });
      }
  
    });
    
  } catch (error) {
    console.log(error)
  }

    // Level 2
  try {
    let navLevelThreeLinks = document.querySelectorAll(".navLevel3 .navLevel3Link");
    navLevelThreeLinks?.forEach(function (link) {
      if (!link.nextElementSibling) {
        link?.addEventListener('click', function () {
          let linkType = 'link';
          let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
          let icidValue = "website_organic_" + 'nav' + ":" + linkType + ":" + linkName;
          let datalayerParams = {
            "link": link ? link : '',
            "linkName": linkName ? linkName : '',
            "linkType": linkType ? linkType : '',
          }
          passDatalayerValue(datalayerParams, icidValue)
        });
      }

    });
    
  } catch (error) {
    console.log(error)
  }

  // Main dropdown
  try {
    let mainDropdown = document.querySelectorAll(".mainDopDownwrapp ul li a");
    mainDropdown?.forEach(function (link) {
      link?.addEventListener('click', function () {
        let linkType = 'link';
        let linkName = link.getAttribute("data-value").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let icidValue = "website_organic_" + 'nav_' + 'maindropdown' + ":" + linkType + ":" + linkName;
        let datalayerParams = {
          "link": link ? link : '',
          "linkName": linkName ? linkName : '',
          "linkType": linkType ? linkType : '',
        }
        passDatalayerValue(datalayerParams, icidValue)
      });
  
    });
    
  } catch (error) {
    console.log(error)
  }

  // Notification Box
  try {
    let notifyBox = document.querySelectorAll(".notifyBox .contentwrapp a");
    notifyBox?.forEach(function (link) {
      link?.addEventListener('click', function () {
        let linkType = link.getAttribute('href') ? 'link' : 'button';
        let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let newLinkPosition = link.closest(".contentwrapp").querySelector("img").getAttribute("alt").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let linkPosition = "website_organic_nav_notification_" + newLinkPosition;
        let icidValue = linkPosition + ":" + linkType + ":" + linkName;
        let datalayerParams = {
          "link": link ? link : '',
          "linkPosition": linkPosition ? linkPosition : '',
          "linkName": linkName ? linkName : '',
          "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
      });
  
    });
    
  } catch (error) {
    console.log(error)
  }

  // Level4 Title 
  try {
    let languageDropdown = document.querySelectorAll("nav .langList a");
    languageDropdown?.forEach(function (link) {
      link?.addEventListener('click', function () {
        let linkType = 'link';
        let linkName = link.getAttribute("data-lang").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let icidValue = "website_organic_" + 'nav_' + 'languagelist' + ":" + linkType + ":" + linkName;
        let datalayerParams = {
          "link": link ? link : '',
          "linkName": linkName ? linkName : '',
          "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
      });
  
    });
    
  } catch (error) {
    console.log(error)
  }

  // Header End

    // NeedHelp
  //   try {
  //     var needHelpButton = document.querySelectorAll(".navLevel3 .navLevel4 .leftMenuul .rightMenu .popularMenu ul li a");
  //     needHelpButton.forEach(function (link) {
  //     link.addEventListener('click', function () {
  //         let navlevel1 = link.closest(".navLevel4").parentElement.querySelector(".navLevel3Link").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
  //         let navLevel2 = link.closest(".rightMenu").parentElement.querySelector(".leftulLink").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
  //         let navLevel3 = link.closest(".popularMenu").querySelector(".heading").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
  //         let linkPosition = navlevel1 + "_" + navLevel2 + "_" + navLevel3;
  //         let linkType = link.getAttribute('href') ? 'link' : 'button';
  //         var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
  //         let icidValue = "website_organic_nav_" + linkPosition + ":" + linkType + ":" + linkName;
  //         let datalayerParams = {
  //             "link": link ? link : '',
  //             "linkPosition": linkPosition ? linkPosition : '',
  //             "linkType": linkType ? linkType : '',
  //             "linkName": linkName ? linkName : '',
  //         };
  //         passDatalayerValue(datalayerParams, icidValue);
  //     });
  // });

  // } catch (error) {
  //         console.log(error)
  // }

  // header about us

  
  try {
    let aboutusBtn = document.querySelectorAll(".fixed-header .right-nav .nav-list .tooltipDroplist li a");
    aboutusBtn?.forEach(function (link) {
      link.addEventListener('click', function () {
        let linkPosition = "website_organic_nav_aboutus";
        let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let linkType = link.getAttribute('href') ? 'link' : 'button'
        let icidValue = linkPosition + ":" + linkType + ":" + linkName;
        let datalayerParams = {
          "link": link ? link : '',
          "linkPosition": linkPosition ? linkPosition : '',
          "linkName": linkName ? linkName : '',
          "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
      });
  
    })
    
  } catch (error) {
    console.log(error)
  }


  try {
    let secondLevelBtn = document.querySelectorAll(".navLevel4 .leftMenuul li a");
    secondLevelBtn?.forEach(function (link) {
      link.addEventListener('click', function () {
  
        let linkPosition = link.closest(".navLevel4").parentElement.querySelector(".navLevel3Link").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
        if (link.querySelector('.bestseller')) {
          let linkInnerText = link.querySelector('.bestseller').getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
          linkName = (linkName + "_" + linkInnerText).replace(regex, '').toLowerCase();
        } else {
          linkName = linkName.replace(regex, '').toLowerCase();
        }
        let linkType = link.getAttribute('href') ? 'link' : 'button';
        if (link.closest(".rightMenu") &&  link.closest(".popularMenu")) {
          let navLevel2 = link.closest(".rightMenu").parentElement.querySelector(".leftulLink").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
          let navLevel3 = link.closest(".popularMenu").querySelector(".heading").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
          if (navLevel2 && navLevel3) {
            let newLinkPosition = linkPosition + "_" + navLevel2 + "_" + navLevel3
            let icidValue = "website_organic_nav_" + newLinkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
              "link": link ? link : '',
              "linkPosition": newLinkPosition ? ("website_organic_nav_" + newLinkPosition) : '',
              "linkName": linkName ? linkName : '',
              "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
          }
  
        }
        else {
          let icidValue = "website_organic_nav_" + linkPosition + ":" + linkType + ":" + linkName;
          let datalayerParams = {
            "link": link ? link : '',
            "linkPosition": linkPosition ? ("website_organic_nav_" + linkPosition) : '',
            "linkName": linkName ? linkName : '',
            "linkType": linkType ? linkType : '',
          };
          passDatalayerValue(datalayerParams, icidValue);
        }
  
      });
  
    })
    
  } catch (error) {
    console.log(error)
  }



  // Header End

  try {

    // mobile nav bar
    let navBarMobile = document.querySelectorAll(".header-mobile .menuLevel3 .menuLevel3Link");
    navBarMobile?.forEach(function (link) {
      link?.addEventListener('click', function () {
        let linkPosition = link.closest(".menuLevel3").parentElement.querySelector(".nav_level2_anchor").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let linkType = link.getAttribute('href') ? 'link' : 'button';
        let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        if (link.querySelector('.bestseller')) {
          let linkInnerText = link.querySelector('.bestseller').getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
          linkName = (linkName + "_" + linkInnerText).replace(regex, '').toLowerCase();
        } else {
          linkName = linkName.replace(regex, '').toLowerCase();
        }
        let icidValue = "website_organic_nav_" + linkPosition  + ":" + linkType + ":" + linkName;
        let datalayerParams = {
          "link": link ? link : '',
          "linkPosition": linkPosition ? ("website_organic_nav_" + linkPosition) : '', 
          "linkName": linkName ? linkName : '',
          "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
      });

    });

  } catch (error) {
    console.log(error)
  }

    try {

    // mobile need help
    let needHelpMob = document.querySelectorAll(".header-mobile .popularMenu .managelist");
    needHelpMob?.forEach(function (link) {
      link?.addEventListener('click', function () {
        let linkPosition = link.closest(".items").parentElement.querySelector(".heading").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let linkPositionTwo = link.closest(".menuLevel3").parentElement.querySelector(".nav_level2_anchor").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let linkType = link.getAttribute('href') ? 'link' : 'button';
        let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        let icidValue = "website_organic_nav_" + linkPositionTwo + "_" + linkPosition  + ":" + linkType + ":" + linkName;
        let datalayerParams = {
          "link": link ? link : '',
          "linkPosition": linkPosition ? ("website_organic_nav_" + linkPositionTwo + "_" + linkPosition) : '', 
          "linkName": linkName ? linkName : '',
          "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
      });

    });

  } catch (error) {
    console.log(error)
  }

  // Header Logo Analytics Implementation
  try {
    let headerBtn = document.querySelectorAll(".navtopbar .logo a");
    headerBtn?.forEach(function (link) {
      link?.addEventListener('click', function () {
        let linkType = 'link';
        let linkName = link.querySelector("img").getAttribute("alt").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
        // let icidValue = "website_organic_" + 'nav' + ":" + linkType + ":" + linkName;
        let icidValue = "website_organic_" + 'nav' + ":" + linkType + ":" + 'logo';
        let datalayerParams = {
          "link": link ? link : '',
          "linkName": linkName ? linkName : '',
          "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
      });

    });

  } catch (error) {
    console.log(error)
  }


// });

