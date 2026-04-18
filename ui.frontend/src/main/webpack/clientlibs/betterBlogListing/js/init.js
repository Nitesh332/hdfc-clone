import { callBlogApi } from "./api";
import { renderPaginationList } from "./biz";

document.addEventListener("DOMContentLoaded", function () {
  try {
    callBlogApi().then (function () {
      renderPaginationList();
    });
  } catch (error) {
  }
});
