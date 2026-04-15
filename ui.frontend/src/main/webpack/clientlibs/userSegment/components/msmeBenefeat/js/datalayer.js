    import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

    try {
        // NRI Deposit and NRI Loans End
        let nriLoanBtn = document.querySelectorAll(".nri-deposit .cmp-container .box-container .cmp-container .msme-gloabltrade-slider .cmp-carousel .swiper-wrapper .swiper-slide  .beneFeat-cards .cmp-teaser__action-link");
        nriLoanBtn?.forEach(function (link) {
            link.addEventListener("click", handleClickDeposit);
        });

    } catch (error) {

    }

    try {
        let nriDepositBtn = document.querySelectorAll(".nri-deposit .msme-global-trade-service .cmp-container .cmp-button-cta");
        nriDepositBtn.forEach(function (link) {
            link.addEventListener('click', function () {
                try {
                    let linkPosition = link.closest('.nri-deposit').querySelector('.msme-global-trade-service .msme-gloablservice-head .cmp-extended-text .section-title').getAttribute('data-labeltext').trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
                    let linkName = link.querySelector('.cmp-button-cta__text').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                    let linkType = link.getAttribute('href') ? 'link' : 'button'
                    let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                    let datalayerParams = {
                        "link": link ? link : '',
                        "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                        "linkName": linkName ? linkName : '',
                        "linkType": linkType ? linkType : '',
                    };
                    passDatalayerValue(datalayerParams, icidValue);
                } catch (error) {

                }
            });

        })

    } catch (error) {

    }


    try {
        let nriInvestmentBtn = document.querySelectorAll(".nri-investment .beneFeat-cards .cmp-teaser__action-link");
        nriInvestmentBtn?.forEach(function (link) {
            link.removeEventListener("click", handleClickDeposit);
            link.addEventListener("click", handleClick);
        });

    } catch (error) {

    }

    // NRI Deposit and NRI Loans End


    function handleClick(event) {
        try {
            let link = event.currentTarget;
            let title = link.closest('.nri-investment').querySelector('.section-title') ? link.closest('.nri-investment').querySelector('.section-title') : link.closest('.teaser').querySelector('.section-title')
            let linkPosition = title.getAttribute('data-labeltext').trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
            let linkType = "link";
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        } catch (error) {

        }
    }
    function handleClickDeposit(event) {
        try {
            let link = event.currentTarget;
            let linkPosition = link.closest('.nri-deposit').querySelector('.section-title').getAttribute('data-labeltext').trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
            let linkSubPosition = link.closest(".teaser").querySelector(".section-title").getAttribute("data-labeltext").trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
            let linkType = "link";
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let icidValue = "website_organic_" + linkPosition + "-" + linkSubPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        } catch (error) {

        }
    }

    try {
        let oppurtunitiesBtns = document.querySelectorAll(".careersopportunities-wrapp .student-wrapper .cmp-teaser__action-link");
        oppurtunitiesBtns.forEach(function (link) {
            link.removeEventListener("click", handleClickDeposit);
            link.addEventListener("click", handleOppurtunitiesClick)
        })

    } catch (error) {

    }

    function handleOppurtunitiesClick(event) {
        let link = event.currentTarget;
        let linkPosition = link.closest('.teaser').querySelector('.section-title').getAttribute('data-labeltext').trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
        let linkType = "link";
        let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
        let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
        let datalayerParams = {
            "link": link ? link : '',
            "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
            "linkType": linkType ? linkType : '',
            "linkName": linkName ? linkName : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
    }

