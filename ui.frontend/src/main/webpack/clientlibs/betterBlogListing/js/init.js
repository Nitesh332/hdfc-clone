import { callBlogApi } from "./api";
import { renderPaginationList } from "./biz";

document.addEventListener("DOMContentLoaded", function () {
  try {
    const blogsListing = document.querySelectorAll('.blogsListing');
   if(blogsListing.length > 0) {
     callBlogApi().then (function (data) {
      renderPaginationList(data);
    });
   }
  } catch (error) {
    console.log(error,"Error")
  }
});
