export function callBlogApi() {
    try {
        return new Promise(function (resolve, reject) {
            if (jsHelper.isDef(dataMapping.blogs) && !jsHelper.isEmpObj(dataMapping.blogs)) {
                resolve(dataMapping.blogs);
            } else {
                dataMapping.getBlogDetails(apiConfig.BLOG_SERVICE).then(function (data) {
                    dataMapping.blogs = data;
                    updateDataMapping();
                    resolve(dataMapping.blogs);
                }).catch(function (error) {
                    reject(error);
                });
            }
        });
    } catch (error) {
        console.log(error);
    }
}
