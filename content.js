// 页面加载完成后执行（确保DOM已渲染）
window.addEventListener('load', () => {
  // 1. 创建悬浮按钮和提示框元素
  createFloatButton();
});

// 创建右上角悬浮按钮
function createFloatButton() {
  // 避免重复创建按钮（页面刷新/跳转时）
  if (document.getElementById('wechat-copy-btn')) return;

  // -------------------------- 创建按钮 --------------------------
  const copyBtn = document.createElement('button');
  copyBtn.id = 'wechat-copy-btn';
  copyBtn.textContent = '复制标题 + 链接';
  copyBtn.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #07C160;
    color: white;
    border: none;
    border-radius: 20px;
    padding: 8px 16px;
    font-size: 14px;
    cursor: pointer;
    z-index: 999999;  // 置顶显示，不被页面元素遮挡
    box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    transition: all 0.3s ease;
  `;

  // 按钮hover效果
  copyBtn.addEventListener('mouseover', () => {
    copyBtn.style.background = '#06A856';
    copyBtn.style.transform = 'scale(1.05)';
  });
  copyBtn.addEventListener('mouseout', () => {
    copyBtn.style.background = '#07C160';
    copyBtn.style.transform = 'scale(1)';
  });

  // -------------------------- 创建复制提示框 --------------------------
  const tipBox = document.createElement('div');
  tipBox.id = 'wechat-copy-tip';
  tipBox.style.cssText = `
    position: fixed;
    top: 60px;
    right: 20px;
    background: rgba(0,0,0,0.7);
    color: white;
    border-radius: 4px;
    padding: 6px 12px;
    font-size: 12px;
    z-index: 999999;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;  // 不影响页面其他操作
  `;

  // -------------------------- 按钮点击复制逻辑 --------------------------
  copyBtn.addEventListener('click', () => {
    // 提取微信文章标题（适配多种DOM结构，防止提取失败）
    let title = '';
    const titleElem = document.querySelector('.rich_media_title') ||  // 主流类名
                      document.querySelector('h1.rich_media_title') ||  // 带层级的类名
                      document.querySelector('.js_title') ||  // 备用类名
                      document.title;  // 最后 fallback 到页面标题
    title = titleElem ? titleElem.textContent.trim() : '未获取到标题';

    // 提取文章链接（当前页面URL）
    const url = window.location.href;

    // 拼接复制内容
    const copyContent = `${title}\n${url}`;

    // 写入剪贴板并显示提示
    navigator.clipboard.writeText(copyContent)
      .then(() => {
        showTip(tipBox, '复制成功！', '#07C160');
      })
      .catch((err) => {
        showTip(tipBox, '复制失败，请手动复制', '#FF4D4F');
        console.error('复制失败：', err);
      });
  });

  // -------------------------- 添加元素到页面 --------------------------
  document.body.appendChild(copyBtn);
  document.body.appendChild(tipBox);
}

// 显示复制提示（3秒后自动隐藏）
function showTip(tipBox, text, color) {
  tipBox.textContent = text;
  tipBox.style.opacity = '1';
  tipBox.style.color = color;

  setTimeout(() => {
    tipBox.style.opacity = '0';
  }, 3000);
}

// 适配微信页面动态加载（防止按钮被页面脚本覆盖）
setTimeout(() => {
  createFloatButton();
}, 1000);