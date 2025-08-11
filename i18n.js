// 国际化支持模块
class I18n {
    constructor() {
        this.currentLanguage = 'zh-CN';
        this.translations = {
            'zh-CN': {
                // 页面标题和描述
                'page.title': '单位换算器',
                'page.description': '专业的单位换算工具，支持长度、重量、温度、面积、体积、时间、速度、压力等多种单位转换',
                
                // 类别
                categories: {
                    weight: '重量',
                    length: '长度',
                    temperature: '温度',
                    volume: '体积',
                    area: '面积',
                    time: '时间',
                    speed: '速度',
                    energy: '能量',
                    power: '功率',
                    pressure: '压力',
                    data: '数据存储',
                    angle: '角度',
                    frequency: '频率',
                    fuel: '燃油经济性'
                },
                
                // 换算器界面
                'converter.from': '从',
                'converter.to': '到',
                'converter.input.placeholder': '请输入数值',
                'converter.result.placeholder': '转换结果',
                'converter.swap': '交换单位',
                'converter.convert': '转换',
                'converter.clear': '清空',
                'converter.copy': '复制结果',
                'converter.favorite': '收藏',
                
                // 批量换算
                'batch.title': '批量换算',
                'batch.input.placeholder': '请输入多个数值，用逗号分隔',
                'batch.convert': '批量转换',
                'batch.clear': '清空',
                'batch.copy': '复制结果',
                

                
                // 收藏夹
                'favorites.title': '收藏夹',
                'favorites.empty': '暂无收藏的换算',
                'favorites.clear': '清空收藏',
                'favorites.export': '导出收藏',
                'favorites.import': '导入收藏',
                
                // 历史记录
                'history.title': '历史记录',
                'history.empty': '暂无历史记录',
                'history.clear': '清空历史',
                'history.export': '导出历史',
                'history.import': '导入历史',
                
                // 设置
                'settings.title': '设置',
                'settings.language': '语言',

                'settings.precision': '精度',
                'settings.precision.desc': '小数点后位数',
                'settings.shortcuts': '快捷键',
                'settings.shortcuts.desc': '启用键盘快捷键',
                'settings.close': '关闭',
                
                // 语言选项
                'language.zh-CN': '中文简体',
                'language.zh-TW': '中文繁体',
                'language.en': 'English',
                'language.es': 'Español',
                'language.fr': 'Français',
                'language.de': 'Deutsch',
                'language.ja': '日本語',
                'language.ko': '한국어',
                'language.ar': 'العربية',
                'language.ru': 'Русский',
                'language.pt': 'Português',
                
                // 页脚
                'footer.copyright': '© 2024 单位换算器. 保留所有权利.',
                
                // 提示信息
                'toast.copied': '已复制到剪贴板',
                'toast.cleared': '已清空',
                'toast.favorited': '已添加到收藏',
                'toast.unfavorited': '已从收藏中移除',
                'toast.exported': '已导出',
                'toast.imported': '已导入',
                'toast.error': '操作失败',
                
                // 单位名称
                'unit.mm': '毫米',
                'unit.cm': '厘米',
                'unit.m': '米',
                'unit.km': '千米',
                'unit.inch': '英寸',
                'unit.ft': '英尺',
                'unit.yard': '码',
                'unit.mile': '英里',
                'unit.nm': '海里',
                'unit.mg': '毫克',
                'unit.g': '克',
                'unit.kg': '千克',
                'unit.ton': '吨',
                'unit.jin': '斤',
                'unit.liang': '两',
                'unit.oz': '盎司',
                'unit.lb': '磅',
                'unit.stone': '英石',
                'unit.grain': '格令',
                'unit.celsius': '摄氏度',
        'unit.fahrenheit': '华氏度',
        'unit.kelvin': '开尔文',
        'unit.rankine': '兰氏度',
                'unit.mm2': '平方毫米',
                'unit.cm2': '平方厘米',
                'unit.m2': '平方米',
                'unit.km2': '平方千米',
                'unit.hectare': '公顷',
                'unit.acre': '英亩',
                'unit.sq_ft': '平方英尺',
                'unit.sq_inch': '平方英寸',
                'unit.ml': '毫升',
                'unit.l': '升',
                'unit.m3': '立方米',
                'unit.cm3': '立方厘米',
                'unit.gal_us': '美制加仑',
                'unit.gal_uk': '英制加仑',
                'unit.qt': '夸脱',
                'unit.pt': '品脱',
                'unit.cup': '杯',
                'unit.fl_oz': '液体盎司',
                'unit.ms': '毫秒',
                'unit.s': '秒',
                'unit.min': '分钟',
                'unit.h': '小时',
                'unit.day': '天',
                'unit.week': '周',
                'unit.month': '月',
                'unit.year': '年',
                'unit.mps': '米/秒',
                'unit.kmh': '千米/小时',
                'unit.mph': '英里/小时',
                'unit.knot': '节',
                'unit.fts': '英尺/秒',
                'unit.mach': '马赫',
                'unit.pa': '帕斯卡',
                'unit.kpa': '千帕',
                'unit.mpa': '兆帕',
                'unit.bar': '巴',
                'unit.atm': '标准大气压',
                'unit.psi': '磅/平方英寸',
                
                // 能量单位
                'unit.j': '焦耳',
                'unit.kj': '千焦',
                'unit.cal': '卡路里',
                'unit.kcal': '千卡',
                'unit.btu': '英热单位',
                'unit.kwh': '千瓦时',
                'unit.wh': '瓦时',
                
                // 功率单位
                'unit.w': '瓦特',
                'unit.kw': '千瓦',
                'unit.mw': '兆瓦',
                'unit.hp': '马力',
                'unit.bhp': '制动马力',
                'unit.ps': '公制马力',
                
                // 数据存储单位
                'unit.b': '字节',
                'unit.kb': '千字节',
                'unit.mb': '兆字节',
                'unit.gb': '吉字节',
                'unit.tb': '太字节',
                'unit.pb': '拍字节',
                'unit.bit': '比特',
                
                // 角度单位
                'unit.deg': '度',
                'unit.rad': '弧度',
                'unit.grad': '百分度',
                'unit.rev': '转',
                'unit.mrad': '毫弧度',
                
                // 频率单位
                'unit.hz': '赫兹',
                'unit.khz': '千赫',
                'unit.mhz': '兆赫',
                'unit.ghz': '吉赫',
                'unit.rpm': '转/分',
                'unit.rps': '转/秒',
                
                // 燃油经济性单位
                'unit.l100km': '升/100公里',
                'unit.mpg_us': '英里/加仑(美)',
                'unit.mpg_uk': '英里/加仑(英)',
                'unit.kml': '公里/升',
                'unit.l100mi': '升/100英里'
            },
            'en': {
                // Page title and description
                'page.title': 'Unit Converter',
                'page.description': 'Professional unit conversion tool supporting length, weight, temperature, area, volume, time, speed, pressure and more',
                
                // Categories
                categories: {
                    length: 'Length',
                    weight: 'Weight',
                    temperature: 'Temperature',
                    area: 'Area',
                    volume: 'Volume',
                    time: 'Time',
                    speed: 'Speed',
                    energy: 'Energy',
                    power: 'Power',
                    pressure: 'Pressure',
                    data: 'Data Storage',
                    angle: 'Angle',
                    frequency: 'Frequency',
                    fuel: 'Fuel Economy'
                },
                
                // Converter interface
                'converter.from': 'From',
                'converter.to': 'To',
                'converter.input.placeholder': 'Enter value',
                'converter.result.placeholder': 'Conversion result',
                'converter.swap': 'Swap units',
                'converter.clear': 'Clear',
                'converter.copy': 'Copy result',
                'converter.favorite': 'Favorite',
                
                // Batch conversion
                'batch.title': 'Batch Conversion',
                'batch.input.placeholder': 'Enter multiple values, separated by commas',
                'batch.convert': 'Batch Convert',
                'batch.clear': 'Clear',
                'batch.copy': 'Copy Results',
                

                
                // Favorites
                'favorites.title': 'Favorites',
                'favorites.empty': 'No favorite conversions',
                'favorites.clear': 'Clear Favorites',
                'favorites.export': 'Export Favorites',
                'favorites.import': 'Import Favorites',
                
                // History
                'history.title': 'History',
                'history.empty': 'No conversion history',
                'history.clear': 'Clear History',
                'history.export': 'Export History',
                'history.import': 'Import History',
                
                // Settings
                'settings.title': 'Settings',
                'settings.language': 'Language',

                'settings.precision': 'Precision',
                'settings.precision.desc': 'Decimal places',
                'settings.shortcuts': 'Shortcuts',
                'settings.shortcuts.desc': 'Enable keyboard shortcuts',
                'settings.close': 'Close',
                
                // Language options
                'language.zh-CN': '中文简体',
                'language.zh-TW': '中文繁体',
                'language.en': 'English',
                'language.es': 'Español',
                'language.fr': 'Français',
                'language.de': 'Deutsch',
                'language.ja': '日本語',
                'language.ko': '한국어',
                'language.ar': 'العربية',
                'language.ru': 'Русский',
                'language.pt': 'Português',
                
                // Footer
                'footer.copyright': '© 2024 Unit Converter. All rights reserved.',
                
                // Toast messages
                'toast.copied': 'Copied to clipboard',
                'toast.cleared': 'Cleared',
                'toast.favorited': 'Added to favorites',
                'toast.unfavorited': 'Removed from favorites',
                'toast.exported': 'Exported',
                'toast.imported': 'Imported',
                'toast.error': 'Operation failed',
                
                // Unit names
                'unit.mm': 'Millimeter',
                'unit.cm': 'Centimeter',
                'unit.m': 'Meter',
                'unit.km': 'Kilometer',
                'unit.inch': 'Inch',
                'unit.ft': 'Foot',
                'unit.yard': 'Yard',
                'unit.mile': 'Mile',
                'unit.nm': 'Nautical Mile',
                'unit.mg': 'Milligram',
                'unit.g': 'Gram',
                'unit.kg': 'Kilogram',
                'unit.ton': 'Ton',
                'unit.jin': 'Jin',
                'unit.liang': 'Liang',
                'unit.oz': 'Ounce',
                'unit.lb': 'Pound',
                'unit.stone': 'Stone',
                'unit.grain': 'Grain',
                'unit.celsius': 'Celsius',
        'unit.fahrenheit': 'Fahrenheit',
        'unit.kelvin': 'Kelvin',
        'unit.rankine': 'Rankine',
                'unit.mm2': 'Square Millimeter',
                'unit.cm2': 'Square Centimeter',
                'unit.m2': 'Square Meter',
                'unit.km2': 'Square Kilometer',
                'unit.hectare': 'Hectare',
                'unit.acre': 'Acre',
                'unit.sq_ft': 'Square Foot',
                'unit.sq_inch': 'Square Inch',
                'unit.ml': 'Milliliter',
                'unit.l': 'Liter',
                'unit.m3': 'Cubic Meter',
                'unit.cm3': 'Cubic Centimeter',
                'unit.gal_us': 'US Gallon',
                'unit.gal_uk': 'UK Gallon',
                'unit.qt': 'Quart',
                'unit.pt': 'Pint',
                'unit.cup': 'Cup',
                'unit.fl_oz': 'Fluid Ounce',
                'unit.ms': 'Millisecond',
                'unit.s': 'Second',
                'unit.min': 'Minute',
                'unit.h': 'Hour',
                'unit.day': 'Day',
                'unit.week': 'Week',
                'unit.month': 'Month',
                'unit.year': 'Year',
                'unit.mps': 'Meter/Second',
                'unit.kmh': 'Kilometer/Hour',
                'unit.mph': 'Mile/Hour',
                'unit.knot': 'Knot',
                'unit.fts': 'Foot/Second',
                'unit.mach': 'Mach',
                'unit.pa': 'Pascal',
                'unit.kpa': 'Kilopascal',
                'unit.mpa': 'Megapascal',
                'unit.bar': 'Bar',
                'unit.atm': 'Atmosphere',
                'unit.psi': 'PSI',
                
                // Energy units
                'unit.j': 'Joule',
                'unit.kj': 'Kilojoule',
                'unit.cal': 'Calorie',
                'unit.kcal': 'Kilocalorie',
                'unit.btu': 'BTU',
                'unit.kwh': 'Kilowatt Hour',
                'unit.wh': 'Watt Hour',
                
                // Power units
                'unit.w': 'Watt',
                'unit.kw': 'Kilowatt',
                'unit.mw': 'Megawatt',
                'unit.hp': 'Horsepower',
                'unit.bhp': 'Brake Horsepower',
                'unit.ps': 'Metric Horsepower',
                
                // Data storage units
                'unit.b': 'Byte',
                'unit.kb': 'Kilobyte',
                'unit.mb': 'Megabyte',
                'unit.gb': 'Gigabyte',
                'unit.tb': 'Terabyte',
                'unit.pb': 'Petabyte',
                'unit.bit': 'Bit',
                
                // Angle units
                'unit.deg': 'Degree',
                'unit.rad': 'Radian',
                'unit.grad': 'Gradian',
                'unit.rev': 'Revolution',
                'unit.mrad': 'Milliradian',
                
                // Frequency units
                'unit.hz': 'Hertz',
                'unit.khz': 'Kilohertz',
                'unit.mhz': 'Megahertz',
                'unit.ghz': 'Gigahertz',
                'unit.rpm': 'RPM',
                'unit.rps': 'RPS',
                
                // Fuel economy units
                'unit.l100km': 'L/100km',
                'unit.mpg_us': 'MPG (US)',
                'unit.mpg_uk': 'MPG (UK)',
                'unit.kml': 'km/L',
                'unit.l100mi': 'L/100mi'
            }
        };
        
        this.detectLanguage();
    }
    
    // 检测用户语言
    detectLanguage() {
        const saved = localStorage.getItem('language');
        if (saved && this.translations[saved]) {
            this.currentLanguage = saved;
        } else {
            const browserLang = navigator.language || navigator.userLanguage;
            if (this.translations[browserLang]) {
                this.currentLanguage = browserLang;
            } else if (browserLang.startsWith('zh')) {
                this.currentLanguage = browserLang.includes('TW') || browserLang.includes('HK') ? 'zh-TW' : 'zh-CN';
            } else {
                this.currentLanguage = 'en';
            }
        }
    }
    
    // 设置语言
    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLanguage = lang;
            localStorage.setItem('language', lang);
            this.updateUI();
            this.updatePageMeta();
            document.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: lang } }));
        }
    }
    
    // 获取当前语言
    getCurrentLanguage() {
        return this.currentLanguage;
    }
    
    // 获取翻译文本
    t(key, defaultText = '') {
        const translation = this.translations[this.currentLanguage];
        if (!translation) return defaultText || key;
        
        // 支持嵌套键名（如 categories.speed）
        const keys = key.split('.');
        let value = translation;
        
        for (const k of keys) {
            if (value && typeof value === 'object' && value[k] !== undefined) {
                value = value[k];
            } else {
                return defaultText || key;
            }
        }
        
        return value || defaultText || key;
    }
    
    // 更新UI
    updateUI() {
        // 更新所有带有 data-i18n 属性的元素
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.t(key);
        });
        
        // 更新所有带有 data-i18n-placeholder 属性的元素
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.t(key);
        });
        
        // 更新所有带有 data-i18n-title 属性的元素
        document.querySelectorAll('[data-i18n-title]').forEach(element => {
            const key = element.getAttribute('data-i18n-title');
            element.title = this.t(key);
        });
        
        // 更新所有带有 data-i18n-aria-label 属性的元素
        document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
            const key = element.getAttribute('data-i18n-aria-label');
            element.setAttribute('aria-label', this.t(key));
        });
        
        // 更新所有带有 data-i18n-value 属性的元素
        document.querySelectorAll('[data-i18n-value]').forEach(element => {
            const key = element.getAttribute('data-i18n-value');
            element.value = this.t(key);
        });
    }
    
    // 更新页面元数据
    updatePageMeta() {
        document.title = this.t('page.title');
        
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.content = this.t('page.description');
        }
        
        // 更新 HTML lang 属性
        document.documentElement.lang = this.currentLanguage;
        
        // 设置 RTL 方向（阿拉伯语）
        if (this.currentLanguage === 'ar') {
            document.documentElement.dir = 'rtl';
        } else {
            document.documentElement.dir = 'ltr';
        }
    }
    
    // 检查是否为RTL语言
    isRTL() {
        const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
        return rtlLanguages.includes(this.currentLanguage);
    }
    
    // 获取支持的语言列表
    getSupportedLanguages() {
        return Object.keys(this.translations);
    }
}

// 导出 I18n 类
if (typeof module !== 'undefined' && module.exports) {
    module.exports = I18n;
} else {
    window.I18n = I18n;
}