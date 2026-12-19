/**
 * 站点访问量统计
 * 功能：
 * 1. 统计站点总访问量
 * 2. 本地调试不计入访问量
 * 3. 支持访问量重置
 */

interface PageViewsConfig {
    storageKey: string;
    resetKey: string;
    localhostPatterns: string[];
}

class PageViewsCounter {
    private config: PageViewsConfig;
    
    constructor() {
        this.config = {
            storageKey: 'site_pageviews', // 与hugo.yaml中的配置对应
            resetKey: 'pageviews_reset_date',
            localhostPatterns: [
                'localhost',
                '127.0.0.1',
                '0.0.0.0',
                '::1'
            ]
        };
    }
    
    /**
     * 检查是否为本地调试环境
     */
    private isLocalhost(): boolean {
        const hostname = window.location.hostname;
        const port = window.location.port;
        
        // 检查主机名
        for (const pattern of this.config.localhostPatterns) {
            if (hostname.includes(pattern)) {
                return true;
            }
        }
        
        // 检查是否为开发端口
        if (port === '1313' || port === '8080' || port === '3000') {
            return true;
        }
        
        return false;
    }
    
    /**
     * 获取当前访问量
     */
    private getPageViews(): number {
        try {
            const stored = localStorage.getItem(this.config.storageKey);
            return stored ? parseInt(stored, 10) : 0;
        } catch (e) {
            console.warn('无法访问localStorage:', e);
            return 0;
        }
    }
    
    /**
     * 保存访问量
     */
    private savePageViews(count: number): void {
        try {
            localStorage.setItem(this.config.storageKey, count.toString());
        } catch (e) {
            console.warn('无法保存到localStorage:', e);
        }
    }
    
    /**
     * 增加访问量
     */
    private incrementPageViews(): void {
        // 如果是本地调试环境，不增加访问量
        if (this.isLocalhost()) {
            console.log('本地调试环境，不计入访问量统计');
            return;
        }
        
        const currentViews = this.getPageViews();
        const newViews = currentViews + 1;
        this.savePageViews(newViews);
        
        // 更新显示
        this.updatePageViewsDisplay(newViews);
    }
    
    /**
     * 更新访问量显示
     */
    private updatePageViewsDisplay(count: number): void {
        const countElement = document.getElementById('pageviews-count');
        if (countElement) {
            countElement.textContent = count.toLocaleString();
        }
    }
    
    /**
     * 重置访问量（可选功能）
     */
    public resetPageViews(): void {
        if (confirm('确定要重置访问量统计吗？')) {
            this.savePageViews(0);
            this.updatePageViewsDisplay(0);
            console.log('访问量已重置');
        }
    }
    
    /**
     * 初始化
     */
    public init(): void {
        // 显示当前访问量
        const currentViews = this.getPageViews();
        this.updatePageViewsDisplay(currentViews);
        
        // 如果不是本地环境，增加访问量
        if (!this.isLocalhost()) {
            this.incrementPageViews();
        }
        
        // 添加重置功能（可选，通过控制台调用）
        (window as any).resetPageViews = () => this.resetPageViews();
        
        console.log('访问量统计系统已初始化');
        console.log('当前环境:', this.isLocalhost() ? '本地调试' : '生产环境');
        console.log('当前访问量:', this.getPageViews());
    }
}

// 创建实例并初始化
const pageViewsCounter = new PageViewsCounter();

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => pageViewsCounter.init());
} else {
    pageViewsCounter.init();
}

// 导出类型定义（如果需要）
export { PageViewsCounter };
