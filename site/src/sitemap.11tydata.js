// sitemap.xml 必须使用完整网址。未设置 SITE_URL 时不生成，避免产生无效的相对地址。
export default {
  eleventyComputed: {
    permalink: (data) => (data.site.url ? "/sitemap.xml" : false),
  },
};
