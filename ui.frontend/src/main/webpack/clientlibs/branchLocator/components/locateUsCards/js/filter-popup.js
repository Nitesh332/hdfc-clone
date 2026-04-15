export function removeUnderscore() {
    let containers = document.querySelectorAll(".basic-detail-container .branch-title,.branchTitle .branch-type,.branchTitle .branch-name,.branchTitle .branch-city,.branchBreadcrumb .cmp-breadcrumb__item,.branchIfscCard .branch-state,.branchIfscCard .branch-name,.branchIfscCard .smalltext");

    containers?.forEach(function (ele) {
        // Use a TreeWalker to find text nodes inside the element
        const walker = document.createTreeWalker(ele, NodeFilter.SHOW_TEXT, null);

        let node;
        while ((node = walker.nextNode())) {
            node.nodeValue = node.nodeValue.replaceAll("_", " ");
        }
    });
}
document.addEventListener("DOMContentLoaded",function()
{
    removeUnderscore();
})