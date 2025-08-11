// 生活单位换算小助手 - Service Worker
// 版本号
const CACHE_VERSION = 'unit-converter-v1.0.0';
const CACHE_NAME = `unit-converter-${CACHE_VERSION}`;

// 需要缓存的文件列表
const CACHE_FILES = [
  './',
  './index.html',
  './styles.css',
  './script.js',
  './i18n.js',
  './manifest.json',
  './icon.svg',
  './icons/icon-72x72.svg',
  './icons/icon-96x96.svg',
  './icons/icon-128x128.svg',
  './icons/icon-144x144.svg',
  './icons/icon-152x152.svg',
  './icons/icon-192x192.svg',
  './icons/icon-384x384.svg',
  './icons/icon-512x512.svg'
];

// 运行时缓存的资源模式
const RUNTIME_CACHE_PATTERNS = [
  // Google Fonts
  /^https:\/\/fonts\.googleapis\.com\//,
  /^https:\/\/fonts\.gstatic\.com\//,
  // CDN资源
  /^https:\/\/cdn\./,
  /^https:\/\/unpkg\./
];

// 安装事件 - 预缓存核心文件
self.addEventListener('install', (event) => {
  console.log('[SW] 安装中...', CACHE_VERSION);
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] 缓存核心文件');
        return cache.addAll(CACHE_FILES);
      })
      .then(() => {
        console.log('[SW] 安装完成');
        // 强制激活新的 Service Worker
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('[SW] 安装失败:', error);
      })
  );
});

// 激活事件 - 清理旧缓存
self.addEventListener('activate', (event) => {
  console.log('[SW] 激活中...', CACHE_VERSION);
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            // 删除旧版本的缓存
            if (cacheName.startsWith('unit-converter-') && cacheName !== CACHE_NAME) {
              console.log('[SW] 删除旧缓存:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('[SW] 激活完成');
        // 立即控制所有客户端
        return self.clients.claim();
      })
      .catch((error) => {
        console.error('[SW] 激活失败:', error);
      })
  );
});

// 获取事件 - 缓存策略
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // 只处理 GET 请求
  if (request.method !== 'GET') {
    return;
  }
  
  // 跳过 chrome-extension 和其他协议
  if (!url.protocol.startsWith('http')) {
    return;
  }
  
  event.respondWith(
    handleFetch(request)
  );
});

// 处理网络请求的核心函数
async function handleFetch(request) {
  const url = new URL(request.url);
  
  try {
    // 1. 对于核心应用文件，使用缓存优先策略
    if (isCoreAppFile(url)) {
      return await cacheFirst(request);
    }
    
    // 2. 对于运行时资源（字体、CDN等），使用网络优先策略
    if (isRuntimeCacheableResource(url)) {
      return await networkFirst(request);
    }
    
    // 3. 对于其他资源，使用网络优先策略
    return await networkFirst(request);
    
  } catch (error) {
    console.error('[SW] 请求处理失败:', error);
    
    // 如果是导航请求且失败，返回离线页面
    if (request.mode === 'navigate') {
      return await caches.match('./index.html');
    }
    
    // 其他情况返回网络错误
    throw error;
  }
}

// 判断是否为核心应用文件
function isCoreAppFile(url) {
  const pathname = url.pathname;
  
  // 应用的核心文件
  const coreFiles = [
    '/',
    '/index.html',
    '/styles.css',
    '/script.js',
    '/i18n-extended.js',
    '/i18n.js',
    '/manifest.json'
  ];
  
  return coreFiles.some(file => pathname.endsWith(file));
}

// 判断是否为运行时可缓存资源
function isRuntimeCacheableResource(url) {
  return RUNTIME_CACHE_PATTERNS.some(pattern => pattern.test(url.href));
}

// 缓存优先策略
async function cacheFirst(request) {
  const cachedResponse = await caches.match(request);
  
  if (cachedResponse) {
    console.log('[SW] 缓存命中:', request.url);
    return cachedResponse;
  }
  
  console.log('[SW] 缓存未命中，从网络获取:', request.url);
  const networkResponse = await fetch(request);
  
  // 缓存成功的响应
  if (networkResponse.ok) {
    const cache = await caches.open(CACHE_NAME);
    cache.put(request, networkResponse.clone());
  }
  
  return networkResponse;
}

// 网络优先策略
async function networkFirst(request) {
  try {
    console.log('[SW] 网络请求:', request.url);
    const networkResponse = await fetch(request);
    
    // 缓存成功的响应
    if (networkResponse.ok && isRuntimeCacheableResource(new URL(request.url))) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
    
  } catch (error) {
    console.log('[SW] 网络失败，尝试缓存:', request.url);
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    throw error;
  }
}

// 消息处理 - 与主线程通信
self.addEventListener('message', (event) => {
  const { type, payload } = event.data;
  
  switch (type) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;
      
    case 'GET_VERSION':
      event.ports[0].postMessage({
        type: 'VERSION',
        version: CACHE_VERSION
      });
      break;
      
    case 'CLEAR_CACHE':
      clearAllCaches().then(() => {
        event.ports[0].postMessage({
          type: 'CACHE_CLEARED'
        });
      });
      break;
      
    case 'UPDATE_CACHE':
      updateCache().then(() => {
        event.ports[0].postMessage({
          type: 'CACHE_UPDATED'
        });
      });
      break;
      
    default:
      console.log('[SW] 未知消息类型:', type);
  }
});

// 清理所有缓存
async function clearAllCaches() {
  const cacheNames = await caches.keys();
  await Promise.all(
    cacheNames.map(cacheName => caches.delete(cacheName))
  );
  console.log('[SW] 所有缓存已清理');
}

// 更新缓存
async function updateCache() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(CACHE_FILES);
  console.log('[SW] 缓存已更新');
}

console.log('[SW] Service Worker 已加载:', CACHE_VERSION);