+++
title = "【Hugo】Hugo + Github 免费部署自己的博客"
date = 2025-09-27
description = "hugo- D在Github上部署静态页面，来免费搭建自己的博客"
categories = [
    "教程&分享"
]
tags = [
    "hugo"
]
image = "hugo.jpg"
+++

## 致谢
参考文章 → [【Hugo】Hugo + Github 免费部署自己的博客](https://letere-gzj.github.io/hugo-stack/p/hugo/custom-blog/)
<hr>


{{< alert type="warn" >}}
{{< expiration-notice >}}
{{< /alert >}}

## 准备
### Hugo下载
- 前往【[Hugo](https://github.com/gohugoio/hugo/tags)】，选择版本下载，下载后解压即可
- Windows下载版本：hugo_extended_xxxxx_windows_amd64.zip

![截图1](jietu1.jpg)  

### git下载
- 前往【[git](https://git-scm.com/)】，根据自己电脑的系统选择对应安装程序下载
- Windows用户一直点下一步，默认安装即可

![截图2](jietu2.jpg)

### 验证
{{< keyboard key="Win" >}} + {{< keyboard key="R" >}}打开运行窗口，输入cmd打开控制台，再分别输入以下命令查看是否安装成功（出现版本号）

```bash
hugo version
```
<br>

```bash
git --version
```

## 搭建博客
### 创建博客
- (1)在hugo.exe所在文件夹的地址栏敲打cmd唤起命令行

![截图3](jietu3.jpg)

- (2)敲打命令`hugo new site xxxx`创建hugo文件
- (3)敲打命名`cd xxxx`切换目录，并把hugo.exe复制到刚生成的文件夹中

![截图4](jietu4.jpg)

- (4)敲打命令`hugo server -D`启动服务，{{< keyboard key="Ctrl" >}} + {{< mouse button="left" text="左键" >}}访问`http://localhost:1313`(一般默认是这个端口)，<kbd>Ctrl</kbd> + <kbd>C</kbd>停止服务

![截图5](jietu5.jpg)

### 安装主题
- (1)前往【[Hugo Themes](https://themes.gohugo.io/)】，挑选自己喜欢的主题，进行下载,推荐本博客所使用的[stack](https://themes.gohugo.io/themes/hugo-theme-stack/)主题
- (2)点击下载按钮，将下载好的主题解压，放到`/themes`文件夹中

![截图6](jietu6.jpg)

- (3)将`exampleSite`样例数据中的 `Content` 和 `hugo.yaml` 复制到主文件夹中，并删掉`hugo.toml`和`content/post/rich-content`
- (4)修改 `hugo.yaml` 中的 `theme`，将他修改为跟主题文件夹同名   

![截图7](jietu7.jpg)

- (5)再次启动hugo服务，查看主题，具体主题配置修改 `hugo.yaml`，这里不细说，感兴趣可自行查找相关文章（如果对本博客的一些配置感兴趣也可评论区留言，未来会专门更新）

![截图8](jietu8.jpg)

## Github常规部署
- (1)前往【[Github](https://github.com/)】，创建仓库 **{github用户名}.github.io**，其他设置默认即可

![截图9](jietu9.jpg)

- (2)前往`Setting -> Pages -> Branch`选择main分支，然后保存，会自动开启 **https://{github用户名}.github.io** 的地址，这地址也是以后访问博客的地址

![截图10](jietu10.jpg)

- (3)回到hugo文件中，执行命令`hugo -D`，会生成public静态资源文件夹

![截图11](jietu11.jpg)

- (4)在public中右键打开git执行以下命令上传到github仓库上，第一次上传可能需要输入账号密码
  
![截图12](jietu12.jpg)

```
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin {你的github仓库地址}
git push -u origin main

```
- (5)上传成功后访问 **https://{github用户名}.github.io**，成功搭建属于自己的Hugo博客
  
{{< alert type="warn" >}}
鄙人能力有限，Github Action自动部署目前还不会，等会了再更新
{{< /alert >}}
