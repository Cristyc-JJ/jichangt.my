<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <title>XML Sitemap | 机场梯 JICHANG TI</title>
        <style>
          body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; background: #F8F8F5; color: #1A1C1A; margin: 0; padding: 32px 20px; }
          .wrap { max-width: 1080px; margin: 0 auto; background: #FCFBF8; border: 1px solid rgba(37,39,36,0.14); border-top: 3px solid #A83232; padding: 28px 32px; }
          h1 { font-family: "Songti SC", Georgia, serif; margin: 0 0 8px; font-size: 24px; }
          p { margin: 0 0 20px; color: #3E423E; font-size: 14px; }
          table { width: 100%; border-collapse: collapse; font-size: 14px; }
          th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid rgba(37,39,36,0.1); }
          th { background: #F1F1EC; font-weight: 700; border-bottom: 1.5px solid #1A1C1A; }
          a { color: #A83232; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>机场梯 JICHANG TI · XML 网站地图</h1>
          <p>供 Google Search Console 与 Bing Webmaster Tools 抓取使用，正式域名：https://jichangt.my</p>
          <xsl:if test="sitemap:sitemapindex">
            <table>
              <thead>
                <tr><th>子 Sitemap 地址</th><th>最后更新时间</th></tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                  <tr>
                    <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                    <td><xsl:value-of select="sitemap:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
          <xsl:if test="sitemap:urlset">
            <p>共收录 <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong> 个规范公开页面。</p>
            <table>
              <thead>
                <tr><th>页面 URL</th><th>更新频率</th><th>优先级</th><th>最后更新</th></tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                    <td><xsl:value-of select="sitemap:changefreq"/></td>
                    <td><xsl:value-of select="sitemap:priority"/></td>
                    <td><xsl:value-of select="sitemap:lastmod"/></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
