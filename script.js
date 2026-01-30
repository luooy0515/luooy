// script.js
// 等待页面完全加载后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('落蛹宇宙网站加载完成。');

    // 平滑滚动导航 (为导航栏链接添加点击事件)
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 减去导航栏高度
                    behavior: 'smooth'
                });
            }
        });
    });

    // 图片悬停效果增强 (可选，已由CSS完成主体部分)
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        // 这里可以添加额外的JS交互，例如点击放大等
        // item.addEventListener('click', function() { ... });
    });
    // Giscus评论系统配置与初始化
    // ！！！重要：以下配置需要你后续填写真实数据 ！！！
    function initializeGiscus() {
        // 检查是否已存在Giscus脚本
        if (typeof giscus === 'undefined') {
            console.warn('Giscus脚本未加载。');
            return;
        }

        // --- 需要你修改的配置部分 ---
        const giscusConfig = {
            // 1. 找到你的仓库
            "repo": "YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME", // 例如: "luoyong2024/oc-website"
            "repo-id": "YOUR_REPO_ID", // 需要从GitHub API获取，教程中会说明
            "category": "Announcements", // 评论分类，可保持默认或新建
            "category-id": "YOUR_CATEGORY_ID", // 同上，需要获取

            // 2. 配置评论显示方式
            "mapping": "pathname", // 建议用 pathname，确保每页评论独立
            "strict": "0",
            "reactions-enabled": "1", // 是否启用表情反应
            "emit-metadata": "0",
            "input-position": "bottom", // 评论框位置 top / bottom
            "theme": "dark", // 主题，可选 light, dark, dark_dimmed, transparent_dark 等
            "lang": "zh-CN",
            "crossorigin": "anonymous",
            "async": true
        };
        // --- 配置结束 ---

        // 创建配置属性
        const giscusElement = document.getElementById('giscus-target');
        if (!giscusElement) {
            console.error('未找到Giscus评论容器。');
            return;
        }

        for (const [key, value] of Object.entries(giscusConfig)) {
            giscusElement.setAttribute(`data-${key}`, value);
        }

        // 渲染Giscus组件
        try {
            giscus.render(giscusElement);
            console.log('Giscus评论系统初始化成功。');
        } catch (error) {
            console.error('Giscus渲染失败:', error);
        }
    }

    // 初始化评论系统 (现在先注释掉，等你完成配置后再取消注释)
    // initializeGiscus();
    // 暂时显示一条提示
    const commentContainer = document.querySelector('.giscus-container');
    if (commentContainer) {
        const tempMsg = document.createElement('p');
        tempMsg.style.textAlign = 'center';
        tempMsg.style.color = '#8888cc';
        tempMsg.style.padding = '2rem';
        tempMsg.innerHTML = '<i class="fas fa-tools"></i> 评论功能正在配置中...<br><small>完成后，这里将显示一个由GitHub驱动的留言板。</small>';
        commentContainer.appendChild(tempMsg);
    }
});