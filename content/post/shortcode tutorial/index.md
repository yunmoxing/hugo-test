---
title: "Shortcodes | 短代码"
date: 2026-04-26
description: "在 Stack 主题上可行的短代码们"
categories:
    - "教程&分享"
tags:
    - "hugo"
image: "marek-piwnicki-rwcONvax9qE-unsplash.jpg"

---
## 致谢
感谢眠于水月间大佬的短代码合集让我省却了寻找的麻烦，本博客许多设计都源于眠于水月间大佬整理的源码，万分感谢(´∀｀)♡  
参考文章 → [Hugo | 在 Stack 主题上可行的短代码们](https://www.sleepymoon.cyou/2023/hugo-shortcodes/)
<hr>

## 准备
打开`custom.scss`和`layouts/shortcodes`文件夹(没有就新建一个)。
## 链接类
### 哔哩哔哩 

1.代码：  

- 新建`bilibili.html`文件，并复制以下代码：
```html
{{ $vid := (.Get 0) }}
{{ $videopage := default 1 (.Get 1) }}
{{ $basicQuery := querify "page" $videopage "high_quality" 1 "as_wide" 1 }}
{{ $videoQuery := "" }}

{{ if strings.HasPrefix (lower $vid) "av" }}
    {{ $videoQuery = querify "aid" (strings.TrimPrefix "av" (lower $vid)) }}
{{ else if strings.HasPrefix (lower $vid) "bv" }}
    {{ $videoQuery = querify "bvid" $vid }}
{{ else }}
    <p>Bilibili 视频av号或BV号错误！请检查视频av号或BV号是否正确</p>
    <p>当前视频av或BV号：{{ $vid }}，视频分P：{{ $videopage }}</p>
{{ end }}

<div class="video-wrapper">
    <iframe src="https://player.bilibili.com/player.html?{{ $basicQuery | safeURL }}&{{ $videoQuery | safeURL }}"
            scrolling="no"
            frameborder="no"
            framespacing="0"
            allowfullscreen="true"
    >
    </iframe>
</div>
```

2.使用：

```
{< bilibili BV1V7411d7iW 0 1 >} //BV号，0/1为是否自动播放,分p数；使用记得双括号
```
效果如下：
{{< bilibili BV1Ya8xzHEu4 0  >}}
<hr>

### 网易云音乐
1.代码：
- 新建`netease.html`文件，并复制以下代码：
```html
<iframe frameborder="no" border="0" marginwidth="0" marginheight="0" width=100% height=86 src="//music.163.com/outchain/player?type=2&id={{ index .Params 0 }}&auto={{ index .Params 1 }}&height=66"></iframe>
```

2.使用：

```
{< netease 557578993 0 >} //歌曲的id;是否自动播放(1为自动播放，0为手动播放)
```
效果如下：
{{< netease 2624625493 0 >}}
<hr>

### PDF
1.代码：
- 新建`pdf.html`文件，并复制以下代码：
```html
<div class="pdf" style="
    padding-bottom: 66%;
    position: relative;
    display: block;
    width: 100%;
    border-bottom: 5px solid;
">
    <iframe
        width="100%"
        height="100%"
        src="{{ .Get "src" }}"
        frameborder="0"
        allowfullscreen=""
        style="
            position: absolute;
            top: 0;
            left: 0" >
    </iframe>
</div>
```

2.使用：
```
{< pdf src="这里放pdf链接，本地文件当然也可以！跟md文件放在一个文件夹里就行。使用的时候请换成双括号。" >}
```
效果如下：
{{< pdf src="现代汉语常用字表.pdf" >}}

<hr>

## 图片类
### 图片轮播
1.代码：
- 新建`imgloop.html`，并复制以下代码：
```html
{{ if .Site.Params.enableimgloop }}
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/Swiper/3.4.2/css/swiper.min.css">
    <!-- Swiper -->
    <div class="swiper-container">
        <div class="swiper-wrapper">
            {{$itItems := split (.Get 0) ","}}
            {{range $itItems }}
            <div class="swiper-slide">
                <img src="{{.}}" alt="">
            </div>
            {{end}}
        </div>
        <!-- Add Pagination -->
        <div class="swiper-pagination"></div>
    </div>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/Swiper/3.4.2/js/swiper.min.js"></script>
     <!-- Initialize Swiper -->
     <script>
        var swiper = new Swiper('.swiper-container', {
            pagination: '.swiper-pagination',
            paginationClickable: true,
        //自动调节高度
        autoHeight: true,
        //键盘左右方向键控制
        keyboardControl : true,
        //鼠标滑轮控制
        mousewheelControl : true,
        //自动切换
        //autoplay : 5000,
        //懒加载
        lazyLoading : true,
		lazyLoadingInPrevNext : true,
		//无限循环
		loop : true,
        });
        </script>
{{ end }}
```
- 在`custom.scss`中添加以下代码：
```scss
//图片轮播
.swiper-container {
    max-width: 820px;
    margin: 2em auto;
}
.swiper-slide {
    text-align: center;
    font-size: 18px;
    background-color: #fff;
    /* Center slide text vertically */
    display: flex;
    justify-content: center;
    align-items: center;
    img {
        margin: 0 !important;
    }
}
```
- 在`hugo.yaml`找到`params`:，添加`enableimgloop: true`

2.使用：
```
{< imgloop "1.jpg,2.jpg,3.jpg" >} //实际使用替换成双括号,图片文件放在当前文章所在目录下。
```
效果如下:
{{< imgloop "星铁1.jpeg,星铁2.jpeg,星铁3.jpeg,星铁4.jpeg,星铁5.jpeg" >}}
## 文字效果类
### 重点标记
1.代码：
- 新建`mark.html`，内容为：
```html
<mark>{{ .Get "text" }}</mark>
```
- 在`custom.scss`中添加：
```scss
//重点标记
mark{
    background: hsla(199, 64%, 63%, 0.696);
}
```
2.使用：
```html
{< mark text="好喜欢你！" >} //实际使用时应为双括号
```
3.效果：{{< mark text="好喜欢你！" >}}
### 高斯模糊
1.代码：
- 在`custom.scss`中添加：
```scss
//文本高斯模糊
.blur {
  color: transparent;
  text-shadow: 0px 0px 8px var(--card-text-color-main);
  transition: all 0.3s ease;
}

.blur:hover {
  color: var(--card-text-color-main);
  text-shadow: none;
}
```
2.使用：
```
<span class="blur">你好<br>换行的话就加个空标签。</span>
```
3.效果：<span class="blur">你好</span>
### 文字颜色渐变
1.代码：
- 在`custom.scss`中添加：
```scss
//文字颜色渐变
.colorfulfont {
    background: linear-gradient(to right, rgb(25, 221, 238), #64f46c); //第一个颜色代码是渐变起始色，第二个颜色代码是渐变结束色；
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}
```
2.使用：
```
<font class="colorfulfont"> 我挑的配色很好看吧！<br>好喜欢蓝色（再次）（再次）<br> 换行的话就加个空标签。</font>
```
3.效果：<font class="colorfulfont"> 我挑的配色很好看吧！</font>
### 文本位置
1.代码：
- 新建`align.html`，内容为：
```html
<p style='text-align:{{ index .Params 0 }}'>{{ index .Params 1 | markdownify }}</p>
```
2.使用：
```
{< align left "文字居左" >}
{< align center "文字居中" >}
{< align right "文字居右" >}
//实际使用记得换成双括号。
```
3.效果：{{< align left "文字居左" >}}
{{< align center "文字居中" >}}
{{< align right "文字居右" >}}
### 摘录引用
1.代码：
- 新建`blockquote.html`，内容为：
```html
<!-- reset scratch variables at the start -->
{{ $.Scratch.Set "bl_author" false }}
{{ $.Scratch.Set "bl_source" false }}
{{ $.Scratch.Set "bl_link" false }}
{{ $.Scratch.Set "bl_title" false }}

{{ if .IsNamedParams }}
  {{ $.Scratch.Set "bl_author" (.Get "author") }}
  {{ $.Scratch.Set "bl_source" (.Get "source") }}
  {{ $.Scratch.Set "bl_link" (.Get "link") }}
  {{ $.Scratch.Set "bl_title" (.Get "title") }}
{{ else }}
  <!-- for the positional version if any -->
{{ end }}

<!-- if title is not set explicitly then we need to beautify the link
     if length of link is more than 32 chars, we will cut it off by 32 and
     then drop everything after the last / if any and put it in into title -->

{{ with $.Scratch.Get "bl_title" }}
  <!-- do nothing -->
{{ else }}
  {{ with $.Scratch.Get "bl_link" }}    <!-- if link is given -->
    {{ range last 1 (split ($.Scratch.Get "bl_link" ) "://") }}  <!-- split by :// and then only take the items after it to remove protocol:// -->
      {{ $.Scratch.Set "title_without_protocol" . }}
    {{ end }}
    {{ range last 1 (split ($.Scratch.Get "title_without_protocol" ) "www.")  }} <!-- also remove the www. at the start if any. we are using a second split because all URLS may not start with it -->
      {{ $.Scratch.Set "title_without_protocol" . }}
    {{ end }}
    {{ $.Scratch.Set "bl_title" ($.Scratch.Get "title_without_protocol") }}

    <!-- if link is longer than 32 bytes we should trim it -->
    {{ if (gt (len ($.Scratch.Get "title_without_protocol") ) 32) }}
      {{ $title := (slicestr ($.Scratch.Get "title_without_protocol") 0 32) }}   <!-- get the first 32 characters of title_without_protocol -->
      {{ $split_by_fw_slash := split $title "/" }}   <!-- now split on / because we want to stop after the last forward slash -->
      {{ $count := (sub (len $split_by_fw_slash) 1) }}   <!-- we want everything but the last part so we adjust the count accordingly -->

      {{ $.Scratch.Set "tempstring" "" }}   <!-- temp variable to hold the concatinated string -->
      {{ range first $count $split_by_fw_slash  }}  <!-- loop through all parts except last and concat them (add / between halves) -->
        {{ $.Scratch.Set "tempstring" ( . | printf "%s%s/" ($.Scratch.Get "tempstring") | printf "%s" ) }}
      {{ end }}
      {{ $.Scratch.Set "bl_title" ( printf "%s..." ($.Scratch.Get "tempstring") | printf "%s" ) }}
    {{ end }}
  {{ end }}
{{ end }}

{{- $type := .Get "type" | default "note" -}}
{{- $class := printf "alert-%s" $type -}}

<div class="{{ $class }}">
  <blockquote>
    <p>{{ .Inner | markdownify }}</p>
    <footer style="text-align:right">
      <strong>{{ with $.Scratch.Get "bl_author" }}{{ . }}{{ end }}</strong>
      {{ with $.Scratch.Get "bl_source" }}
        <cite>{{ . }}</cite>
      {{ else }}
        {{ with $.Scratch.Get "bl_link" }}
          <cite>
            <a href="{{ . }}" title="{{ . }}" rel="noopener noreferrer">{{ $.Scratch.Get "bl_title" }}</a> <!-- can't have new lines here -->
          </cite>
        {{ else }}
          {{ with $.Scratch.Get "bl_title" }}
            <cite>
              {{ $.Scratch.Get "bl_title" }}</a>
            </cite>
          {{ end }}
        {{ end }}
      {{ end }}
    </footer>
  </blockquote>
</div>
```
2.使用：
```
{< blockquote type="note" author="作者名字" source="出处" link="链接地址" title="链接标题（可选）" >}
```
3.效果：
{{< blockquote author="钱钟书" link=" " title="《围城》重印前记" >}}
年复一年，创作的冲动随年衰减，创作的能力逐渐消失——也许两者根本上是一回事，我们常把自己的写作冲动误认为自己的写作才能，自以为要写就意味着会写。
{{< /blockquote >}}
### 居中引用
1.代码：
- 新建`quote-center.html`，内容为：
```html
{{- $type := .Get "type" | default "note" -}}
{{- $class := printf "alert-%s" $type -}}

<div class="{{ $class }}">
  <blockquote class="quote-center">
    {{- $content := .Inner | markdownify -}}
    {{- if not (strings.HasPrefix $content "<p>") -}}
      {{- printf "<p>%s</p>" $content | safeHTML -}}
    {{- else -}}
      {{- $content -}}
    {{- end -}}
  </blockquote>
</div>
```
- 在`custom.scss`中添加以下代码：
```scss
// 诗歌引用格式
blockquote.quote-center {
    position: relative;
    border-left: none;
    padding: 3rem 3.5rem; // 上下和左右内边距，给伪元素留出空间
    box-sizing: border-box;
    overflow: hidden; // 防止伪元素超出块外
    border-top: 0px solid var(--card-separator-color);
    border-bottom: 0px solid var(--card-separator-color);
    p {
      text-align: center !important;
      margin-top: 1.5em;
      margin-bottom: 1.5em;
    }
    &::before {
      position: absolute;
      top: 0.9rem; /* 微调位置 */
      left: 1rem;
  content: '“------';
      color: #6496c8;
      font-size: 3.4rem; /* 放大引号和虚线 */
      font-weight: 500;
      line-height: 1;
      white-space: nowrap;
      max-width: 45%;
      overflow: hidden;
      text-overflow: ellipsis;
      transform: translateY(0.05rem);
      opacity: 0.95;
    }
    &::after {
      position: absolute;
      bottom: 0.9rem;
      right: 1rem;
  content: '------”';
      color: #6496c8;
      font-size: 3.4rem;
      font-weight: 500;
      line-height: 1;
      white-space: nowrap;
      max-width: 45%;
      overflow: hidden;
      text-overflow: ellipsis;
      transform: translateY(-0.05rem);
      opacity: 0.95;
    }
}   
```
2. 使用：
```
{< quote-center >}
人面不知何处去，<br>桃花依旧笑春风。<br>
{< /quote-center >}
```
3.效果：
{{< quote-center >}}
人面不知何处去，<br>桃花依旧笑春风。<br>
{{< /quote-center >}}
## 其它
{{< alert type="tip" title="持续更新中···" >}}
{{< /alert >}}


