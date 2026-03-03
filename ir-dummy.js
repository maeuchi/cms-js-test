(function() {
    console.log('JS loaded');
    // 1. 表示させたい場所のIDを探す
    // ※CMS側で <div id="ir-news-area"></div> を用意しておく想定
    var target = document.getElementById('ir-news-area');
    
    if (!target) {
        console.log("埋め込み先の要素(id=ir-news-area)が見つかりません");
        return;
    }

    // 2. 表示するHTMLの中身（ダミーデータ）
    var htmlContent = `
        <div style="border: 2px solid #0056b3; background: #f0f8ff; padding: 15px; margin: 10px 0;">
            <h4 style="margin-top:0;">【テスト】IRニュース一覧</h4>
            <ul style="padding-left: 20px;">
                <li>2025/10/01 <strong>[適時開示]</strong> 第3四半期決算短信</li>
                <li>2025/09/15 <strong>[お知らせ]</strong> Webサイトリニューアルについて</li>
                <li>2025/08/01 <strong>[PR]</strong> 新サービス開始のお知らせ</li>
            </ul>
            <p style="font-size: 0.8em; color: #666;">※このエリアはGitHub PagesのJSから生成されています。</p>
        </div>
    `;

    // 3. HTMLを書き込む
    target.innerHTML = htmlContent;
})();
