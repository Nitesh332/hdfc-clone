document.addEventListener("DOMContentLoaded", function () {
  try {

    let breadcrumbV2 = document.querySelector(".breadcrumb");

    if (breadcrumbV2) {
      let data = breadcrumbV2.querySelectorAll("input[type='hidden']");
      let link = breadcrumbV2.querySelectorAll(".cmp-breadcrumb__item-link");

      data?.forEach(function (item) {
        link?.forEach(function (link) {
          if (item.dataset.breadcrumbv2level == link.dataset.breadcrumbcount) {
            link.setAttribute("href", item.dataset.breadcrumbv2link);

            if (item.dataset.breadcrumbv2text){
              link.querySelector("[itemprop]").textContent = item.dataset.breadcrumbv2text;
            }
          } 

        });

        item.remove();
      });

    }
  } catch (e) {
    console.log(e);
  }
});
