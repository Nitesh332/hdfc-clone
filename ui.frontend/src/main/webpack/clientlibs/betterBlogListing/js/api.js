export function callBlogApi() {
    try {
        return new Promise(function (resolve, reject) {
            if (jsHelper.isDef(dataMapping.blogs) && !jsHelper.isEmpObj(dataMapping.blogs)) {
                resolve(dataMapping.blogs);
            } else {
                const categoryData = document.querySelector(".subCategoryMatch").dataset.category;
                const categorySubData = document.querySelector(".subCategoryMatch").dataset.subcategory;

                if (categorySubData) {
                    dataMapping.getBlogDetailsBySubCategory(categoryData, categorySubData, apiConfig.BLOG_SERVICE).then(function (data) {
                        // dataMapping.blogs = data;
                        // updateDataMapping();
                        // resolve(dataMapping.blogs);
                        resolve(data);
                    }).catch(function (error) {
                        reject(error);
                    });
                } else {
                    dataMapping.getBlogDetailsByCategory(categoryData, apiConfig.BLOG_SERVICE).then(function (data) {
                        // dataMapping.blogs = data;
                        // updateDataMapping();
                        // resolve(dataMapping.blogs);
                        resolve(data);
                    }).catch(function (error) {
                        reject(error);
                    });
                }
                
            }
        });
    } catch (error) {
        console.log(error);
    }
}
