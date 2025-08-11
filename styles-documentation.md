// 单位转换器应用
const UNIT_DATA = {
    weight: {
        name: '重量',
        icon: '⚖️',
        units: {
            kg: { name: '千克', factor: 1, symbol: 'kg' },
            g: { name: '克', factor: 0.001, symbol: 'g' },
            mg: { name: '毫克', factor: 0.000001, symbol: 'mg' },
            lb: { name: '磅', factor: 0.453592, symbol: 'lb' },
            oz: { name: '盎司', factor: 0.0283495, symbol: 'oz' },
            ton: { name: '吨', factor: 1000, symbol: 't' },
            jin: { name: '斤', factor: 0.5, symbol: '斤' },
            liang: { name: '两', factor: 0.05, symbol: '两' },
            stone: { name: '英石', factor: 6.35029, symbol: 'st' },
            grain: { name: '格令', factor: 0.0000647989, symbol: 'gr' }
        },
        references: [
            '1千克 = 1000克',
            '1磅 ≈ 0.45千克',
            '1盎司 ≈ 28.35克'
        ]
    },
    length: {
        name: '长度',
        icon: '📏',
        units: {
            m: { name: '米', factor: 1, symbol: 'm' },
            cm: { name: '厘米', factor: 0.01, symbol: 'cm' },
            mm: { name: '毫米', factor: 0.001, symbol: 'mm' },
            km: { name: '千米', factor: 1000, symbol: 'km' },
            inch: { name: '英寸', factor: 0.0254, symbol: 'in' },
            ft: { name: '英尺', factor: 0.3048, symbol: 'ft' },
            yard: { name: '码', factor: 0.9144, symbol: 'yd' },
            mile: { name: '英里', factor: 1609.34, symbol: 'mi' },
            nm: { name: '海里', factor: 1852, symbol: 'nmi' }
        },
        references: [
            '1米 = 100厘米',
            '1英尺 = 12英寸',
            '1码 = 3英尺'
        ]
    },
    temperature: {
        name: '温度',
        icon: '🌡️',
        units: {
            celsius: { name: '摄氏度', symbol: '°C' },
            fahrenheit: { name: '华氏度', symbol: '°F' },
            kelvin: { name: '开尔文', symbol: 'K' },
            rankine: { name: '兰氏度', symbol: '°R' }
        },
        references: [
            '水的冰点：0°C = 32°F',
            '水的沸点：100°C = 212°F',
            '人体体温：37°C = 98.6°F'
        ]
    },
    volume: {
        name: '体积',
        icon: '🥤',
        units: {
            l: { name: '升', factor: 1, symbol: 'L' },
            ml: { name: '毫升', factor: 0.001, symbol: 'mL' },
            m3: { name: '立方米', factor: 1000, symbol: 'm³' },
            cm3: { name: '立方厘米', factor: 0.001, symbol: 'cm³' },
            gallon: { name: '加仑', factor: 3.78541, symbol: 'gal' },
            quart: { name: '夸脱', factor: 0.946353, symbol: 'qt' },
            pint: { name: '品脱', factor: 0.473176, symbol: 'pt' },
            cup: { name: '杯', factor: 0.236588, symbol: 'cup' },
            floz: { name: '液体盎司', factor: 0.0295735, symbol: 'fl oz' }
        },
        references: [
            '1升 = 1000毫升',
            '1加仑 ≈ 3.79升',
            '1杯 ≈ 237毫升'
        ]
    },
    area: {
        name: '面积',
        icon: '📐',
        units: {
            m2: { name: '平方米', factor: 1, symbol: 'm²' },
            cm2: { name: '平方厘米', factor: 0.0001, symbol: 'cm²' },
            km2: { name: '平方千米', factor: 1000000, symbol: 'km²' },
            hectare: { name: '公顷', factor: 10000, symbol: 'ha' },
            acre: { name: '英亩', factor: 4046.86, symbol: 'ac' },
            sqft: { name: '平方英尺', factor: 0.092903, symbol: 'ft²' },
            sqin: { name: '平方英寸', factor: 0.00064516, symbol: 'in²' }
        },
        references: [
            '1公顷 = 10000平方米',
            '1英亩 ≈ 4047平方米',
            '1平方英尺 ≈ 0.093平方米'
        ]
    },
    time: {
        name: '时间',
        icon: '⏰',
        units: {
            s: { name: '秒', factor: 1, symbol: 's' },
            min: { name: '分钟', factor: 60, symbol: 'min' },
            h: { name: '小时', factor: 3600, symbol: 'h' },
            day: { name: '天', factor: 86400, symbol: 'd' },
            week: { name: '周', factor: 604800, symbol: 'w' },
            month: { name: '月', factor: 2629746, symbol: 'mo' },
            year: { name: '年', factor: 31556952, symbol: 'y' }
        },
        references: [
            '1分钟 = 60秒',
            '1小时 = 60分钟',
            '1天 = 24小时'
        ]
    },
    speed: {
        name: '速度',
        icon: '🚗',
        units: {
            ms: { name: '米/秒', factor: 1, symbol: 'm/s' },
            kmh: { name: '千米/小时', factor: 0.277778, symbol: 'km/h' },
            mph: { name: '英里/小时', factor: 0.44704, symbol: 'mph' },
            fps: { name: '英尺/秒', factor: 0.3048, symbol: 'ft/s' },
            knot: { name: '节', factor: 0.514444, symbol: 'kn' }
        },
        references: [
            '1千米/小时 ≈ 0.28米/秒',
            '1英里/小时 ≈ 0.45米/秒',
            '1节 ≈ 1.85千米/小时'
        ]
    },
    energy: {
        name: '能量',
        icon: '⚡',
        units: {
            j: { name: '焦耳', factor: 1, symbol: 'J' },
            kj: { name: '千焦', factor: 1000, symbol: 'kJ' },
            cal: { name: '卡路里', factor: 4.184, symbol: 'cal' },
            kcal: { name: '千卡', factor: 4184, symbol: 'kcal' },
            wh: { name: '瓦时', factor: 3600, symbol: 'Wh' },
            kwh: { name: '千瓦时', factor: 3600000, symbol: 'kWh' },
            btu: { name: '英热单位', factor: 1055.06, symbol: 'BTU' }
        },
        references: [
            '1千卡 = 4184焦耳',
            '1千瓦时 = 3.6兆焦',
            '1英热单位 ≈ 1055焦耳'
        ]
    },
    power: {
        name: '功率',
        icon: '🔌',
        units: {
            w: { name: '瓦特', factor: 1, symbol: 'W' },
            kw: { name: '千瓦', factor: 1000, symbol: 'kW' },
            mw: { name: '兆瓦', factor: 1000000, symbol: 'MW' },
            hp: { name: '马力', factor: 745.7, symbol: 'hp' },
            ps: { name: '公制马力', factor: 735.5, symbol: 'PS' }
        },
        references: [
            '1千瓦 = 1000瓦特',
            '1马力 ≈ 746瓦特',
            '1公制马力 ≈ 736瓦特'
        ]
    },
    pressure: {
        name: '压力',
        icon: '🌪️',
        units: {
            pa: { name: '帕斯卡', factor: 1, symbol: 'Pa' },
            kpa: { name: '千帕', factor: 1000, symbol: 'kPa' },
            mpa: { name: '兆帕', factor: 1000000, symbol: 'MPa' },
            bar: { name: '巴', factor: 100000, symbol: 'bar' },
            atm: { name: '标准大气压', factor: 101325, symbol: 'atm' },
            psi: { name: '磅/平方英寸', factor: 6894.76, symbol: 'psi' },
            mmhg: { name: '毫米汞柱', factor: 133.322, symbol: 'mmHg' }
        },
        references: [
            '1标准大气压 = 101325帕斯卡',
            '1巴 = 100千帕',
            '1磅/平方英寸 ≈ 6895帕斯卡'
        ]
    },
    data: {
        name: '数据存储',
        icon: '💾',
        units: {
            b: { name: '字节', factor: 1, symbol: 'B' },
            kb: { name: '千字节', factor: 1024, symbol: 'KB' },
            mb: { name: '兆字节', factor: 1048576, symbol: 'MB' },
            gb: { name: '吉字节', factor: 1073741824, symbol: 'GB' },
            tb: { name: '太字节', factor: 1099511627776, symbol: 'TB' },
            pb: { name: '拍字节', factor: 1125899906842624, symbol: 'PB' }
        },
        references: [
            '1KB = 1024字节',
            '1MB = 1024KB',
            '1GB = 1024MB'
        ]
    },
    angle: {
        name: '角度',
        icon: '📐',
        units: {
            deg: { name: '度', factor: 1, symbol: '°' },
            rad: { name: '弧度', factor: 57.2958, symbol: 'rad' },
            grad: { name: '百分度', factor: 0.9, symbol: 'grad' },
            turn: { name: '圈', factor: 360, symbol: 'turn' }
        },
        references: [
            '1圈 = 360度',
            '1弧度 ≈ 57.3度',
            '1百分度 = 0.9度'
        ]
    },
    frequency: {
        name: '频率',
        icon: '📻',
        units: {
            hz: { name: '赫兹', factor: 1, symbol: 'Hz' },
            khz: { name: '千赫', factor: 1000, symbol: 'kHz' },
            mhz: { name: '兆赫', factor: 1000000, symbol: 'MHz' },
            ghz: { name: '吉赫', factor: 1000000000, symbol: 'GHz' }
        },
        references: [
            '1千赫 = 1000赫兹',
            '1兆赫 = 1000千赫',
            '1吉赫 = 1000兆赫'
        ]
    },
    fuel: {
        name: '燃油经济性',
        icon: '⛽',
        units: {
            l100km: { name: '升/100公里', factor: 1, symbol: 'L/100km' },
            mpg: { name: '英里/加仑', factor: 235.215, symbol: 'mpg' },
            kmpl: { name: '公里/升', factor: 100, symbol: 'km/L' }
        },
        references: [
            '油耗越低越省油',
            '1升/100公里 ≈ 235英里/加仑',
            '公里/升数值越高越省油'
        ]
    }
};

// 应用状态管理
class AppState {
    constructor() {
        this.currentCategory = 'weight';
        this.theme = 'auto';
        this.precision = 6;
        this.history = [];
        this.favorites = [];
        this.loadSettings();
        this.loadHistory();
        this.loadFavorites();
    }

    loadSettings() {
        try {
            const settings = JSON.parse(localStorage.getItem('unitConverterSettings') || '{}');
            this.currentCategory = settings.currentCategory || 'weight';
            this.theme = settings.theme || 'auto';
            this.precision = settings.precision || 6;
        } catch (e) {
            console.warn('Failed to load settings:', e);
        }
    }

    saveSettings() {
        try {
            const settings = {
                currentCategory: this.currentCategory,
                theme: this.theme,
                precision: this.precision
            };
            localStorage.setItem('unitConverterSettings', JSON.stringify(settings));
        } catch (e) {
            console.warn('Failed to save settings:', e);
        }
    }

    addToHistory(conversion) {
        const historyItem = {
            id: Date.now(),
            ...conversion,
            timestamp: new Date().toISOString()
        };
        this.history.unshift(historyItem);
        if (this.history.length > 50) {
            this.history = this.history.slice(0, 50);
        }
        this.saveHistory();
    }

    saveHistory() {
        try {
            localStorage.setItem('unitConverterHistory', JSON.stringify(this.history));
        } catch (e) {
            console.warn('Failed to save history:', e);
        }
    }

    loadHistory() {
        try {
            this.history = JSON.parse(localStorage.getItem('unitConverterHistory') || '[]');
        } catch (e) {
            console.warn('Failed to load history:', e);
            this.history = [];
        }
    }

    addToFavorites(conversion) {
        const favoriteItem = {
            id: Date.now(),
            ...conversion,
            timestamp: new Date().toISOString()
        };
        
        // 检查是否已存在相同的转换
        const exists = this.favorites.some(fav => 
            fav.category === conversion.category &&
            fav.fromUnit === conversion.fromUnit &&
            fav.toUnit === conversion.toUnit
        );
        
        if (!exists) {
            this.favorites.unshift(favoriteItem);
            this.saveFavorites();
            return true;
        }
        return false;
    }

    saveFavorites() {
        try {
            localStorage.setItem('unitConverterFavorites', JSON.stringify(this.favorites));
        } catch (e) {
            console.warn('Failed to save favorites:', e);
        }
    }

    loadFavorites() {
        try {
            this.favorites = JSON.parse(localStorage.getItem('unitConverterFavorites') || '[]');
        } catch (e) {
            console.warn('Failed to load favorites:', e);
            this.favorites = [];
        }
    }
}

// 主要的单位转换器类
class UnitConverter {
    constructor() {
        this.appState = new AppState();
        this.domCache = {};
        this.init();
    }

    init() {
        this.cacheDOMElements();
        this.setupEventListeners();
        this.switchCategory(this.appState.currentCategory);
        this.applyTheme();
        this.updateHistory();
        this.updateFavorites();
    }

    cacheDOMElements() {
        this.domCache = {
            categoryButtons: document.querySelectorAll('.category-btn'),
            inputValue: document.getElementById('inputValue'),
            outputValue: document.getElementById('outputValue'),
            inputUnit: document.getElementById('inputUnit'),
            outputUnit: document.getElementById('outputUnit'),
            swapBtn: document.getElementById('swapBtn'),
            clearBtn: document.getElementById('clearBtn'),
            copyBtn: document.getElementById('copyBtn'),
            favoriteBtn: document.getElementById('favoriteBtn'),
            batchModeBtn: document.getElementById('batchModeBtn'),
            batchSection: document.getElementById('batchSection'),
            batchInput: document.getElementById('batchInput'),
            batchOutput: document.getElementById('batchOutput'),
            themeToggle: document.getElementById('themeToggle'),
            settingsBtn: document.getElementById('settingsBtn'),
            historyList: document.getElementById('historyList'),
            favoritesList: document.getElementById('favoritesList'),
            clearHistoryBtn: document.getElementById('clearHistoryBtn'),
            clearFavoritesBtn: document.getElementById('clearFavoritesBtn'),
            settingsModal: document.getElementById('settingsModal'),
            closeSettingsBtn: document.getElementById('closeSettingsBtn'),
            precisionSlider: document.getElementById('precisionSlider'),
            precisionValue: document.getElementById('precisionValue'),
            references: document.getElementById('references')
        };
    }

    setupEventListeners() {
        // 分类按钮
        this.domCache.categoryButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.switchCategory(btn.dataset.category);
            });
        });

        // 输入框事件
        this.domCache.inputValue.addEventListener('input', () => this.convert());
        this.domCache.inputUnit.addEventListener('change', () => this.convert());
        this.domCache.outputUnit.addEventListener('change', () => this.convert());

        // 按钮事件
        this.domCache.swapBtn.addEventListener('click', () => this.swapUnits());
        this.domCache.clearBtn.addEventListener('click', () => this.clearInput());
        this.domCache.copyBtn.addEventListener('click', () => this.copyResult());
        this.domCache.favoriteBtn.addEventListener('click', () => this.addCurrentToFavorites());
        this.domCache.batchModeBtn.addEventListener('click', () => this.toggleBatchMode());
        this.domCache.batchInput.addEventListener('input', () => this.performBatchConversion());
        this.domCache.themeToggle.addEventListener('click', () => this.toggleTheme());
        this.domCache.settingsBtn.addEventListener('click', () => this.openSettings());
        this.domCache.closeSettingsBtn.addEventListener('click', () => this.closeSettings());
        this.domCache.clearHistoryBtn.addEventListener('click', () => this.clearHistory());
        this.domCache.clearFavoritesBtn.addEventListener('click', () => this.clearFavorites());

        // 精度滑块
        this.domCache.precisionSlider.addEventListener('input', (e) => {
            this.appState.precision = parseInt(e.target.value);
            this.domCache.precisionValue.textContent = this.appState.precision;
            this.appState.saveSettings();
            this.convert();
        });

        // 键盘事件
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));

        // 模态框点击外部关闭
        this.domCache.settingsModal.addEventListener('click', (e) => {
            if (e.target === this.domCache.settingsModal) {
                this.closeSettings();
            }
        });
    }

    switchCategory(category) {
        this.appState.currentCategory = category;
        this.appState.saveSettings();
        this.updateCategoryButtons();
        this.updateUnitSelects();
        this.updateReferences();
        this.convert();
    }

    updateCategoryButtons() {
        this.domCache.categoryButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === this.appState.currentCategory);
        });
    }

    updateUnitSelects() {
        const categoryData = UNIT_DATA[this.appState.currentCategory];
        const units = Object.entries(categoryData.units);
        
        [this.domCache.inputUnit, this.domCache.outputUnit].forEach(select => {
            select.innerHTML = '';
            units.forEach(([key, unit]) => {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = `${unit.name} (${unit.symbol})`;
                select.appendChild(option);
            });
        });
        
        if (units.length > 1) {
            this.domCache.outputUnit.selectedIndex = 1;
        }
    }

    updateReferences() {
        const categoryData = UNIT_DATA[this.appState.currentCategory];
        if (categoryData.references && this.domCache.references) {
            this.domCache.references.innerHTML = categoryData.references
                .map(ref => `<li>${ref}</li>`)
                .join('');
        }
    }

    validateInput(value) {
        return !isNaN(value) && isFinite(value) && value !== '';
    }

    convert() {
        const inputValue = parseFloat(this.domCache.inputValue.value);
        
        if (!this.validateInput(inputValue)) {
            this.domCache.outputValue.value = '';
            return;
        }

        const category = this.currentCategory;
        const fromUnit = this.domCache.inputUnit.value;
        const toUnit = this.domCache.outputUnit.value;
        
        const result = this.performConversion(inputValue, category, fromUnit, toUnit);
        
        if (result !== null) {
            this.domCache.outputValue.value = this.formatNumber(result);
            
            // 添加到历史记录
            const conversion = {
                category,
                fromUnit,
                toUnit,
                inputValue,
                outputValue: result,
                name: `${inputValue} ${UNIT_DATA[category].units[fromUnit].symbol} → ${this.formatNumber(result)} ${UNIT_DATA[category].units[toUnit].symbol}`
            };
            
            this.appState.addToHistory(conversion);
            this.updateHistory();
        } else {
            this.domCache.outputValue.value = '转换错误';
        }
    }

    performConversion(value, category, fromUnit, toUnit) {
        try {
            if (category === 'temperature') {
                return this.convertTemperature(value, fromUnit, toUnit);
            } else {
                const categoryData = UNIT_DATA[category];
                const fromFactor = categoryData.units[fromUnit].factor;
                const toFactor = categoryData.units[toUnit].factor;
                return (value * fromFactor) / toFactor;
            }
        } catch (error) {
            console.error('Conversion error:', error);
            return null;
        }
    }

    convertTemperature(value, fromUnit, toUnit) {
        // 先转换为摄氏度
        let celsius;
        switch (fromUnit) {
            case 'celsius':
                celsius = value;
                break;
            case 'fahrenheit':
                celsius = (value - 32) * 5/9;
                break;
            case 'kelvin':
                celsius = value - 273.15;
                break;
            case 'rankine':
                celsius = (value - 491.67) * 5/9;
                break;
            default:
                return null;
        }
        
        // 再从摄氏度转换为目标单位
        switch (toUnit) {
            case 'celsius':
                return celsius;
            case 'fahrenheit':
                return celsius * 9/5 + 32;
            case 'kelvin':
                return celsius + 273.15;
            case 'rankine':
                return (celsius + 273.15) * 9/5;
            default:
                return null;
        }
    }

    formatNumber(value) {
        if (Math.abs(value) >= 1e6 || (Math.abs(value) < 0.001 && value !== 0)) {
            return value.toExponential(this.appState.precision);
        } else {
            const formatted = parseFloat(value.toFixed(this.appState.precision));
            return formatted.toString();
        }
    }

    swapUnits() {
        const inputUnit = this.domCache.inputUnit.value;
        const outputUnit = this.domCache.outputUnit.value;
        const inputValue = this.domCache.inputValue.value;
        const outputValue = this.domCache.outputValue.value;
        
        this.domCache.inputUnit.value = outputUnit;
        this.domCache.outputUnit.value = inputUnit;
        this.domCache.inputValue.value = outputValue;
        
        this.convert();
    }

    clearInput() {
        this.domCache.inputValue.value = '';
        this.domCache.outputValue.value = '';
        this.domCache.inputValue.focus();
    }

    async copyResult() {
        try {
            const result = this.domCache.outputValue.value;
            if (result && result !== '转换错误') {
                await navigator.clipboard.writeText(result);
                this.showToast('结果已复制到剪贴板');
            }
        } catch (err) {
            console.error('复制失败:', err);
            this.showToast('复制失败');
        }
    }

    addCurrentToFavorites() {
        const inputValue = parseFloat(this.domCache.inputValue.value);
        const outputValue = this.domCache.outputValue.value;
        
        if (!this.validateInput(inputValue) || !outputValue || outputValue === '转换错误') {
            this.showToast('请先进行有效的转换');
            return;
        }
        
        const conversion = {
            category: this.appState.currentCategory,
            fromUnit: this.domCache.inputUnit.value,
            toUnit: this.domCache.outputUnit.value,
            inputValue,
            outputValue: parseFloat(outputValue),
            name: `${inputValue} ${UNIT_DATA[this.appState.currentCategory].units[this.domCache.inputUnit.value].symbol} → ${outputValue} ${UNIT_DATA[this.appState.currentCategory].units[this.domCache.outputUnit.value].symbol}`
        };
        
        if (this.appState.addToFavorites(conversion)) {
            this.showToast('已添加到收藏夹');
            this.updateFavorites();
        } else {
            this.showToast('该转换已在收藏夹中');
        }
    }

    toggleBatchMode() {
        const isVisible = this.domCache.batchSection.style.display !== 'none';
        this.domCache.batchSection.style.display = isVisible ? 'none' : 'block';
        
        // 更新按钮状态
        this.domCache.batchModeBtn.classList.toggle('active', !isVisible);
        
        if (!isVisible) {
            this.performBatchConversion();
        }
    }

    performBatchConversion() {
        const inputText = this.domCache.batchInput.value.trim();
        
        if (!inputText) {
            this.domCache.batchOutput.value = '';
            return;
        }
        
        const lines = inputText.split('\n');
        const results = [];
        
        const fromUnit = this.domCache.inputUnit.value;
        const toUnit = this.domCache.outputUnit.value;
        const category = this.currentCategory;
        
        for (const line of lines) {
            const value = line.trim();
            if (value === '') {
                results.push('');
                continue;
            }
            
            const numValue = parseFloat(value);
            if (isNaN(numValue)) {
                results.push('无效数值');
                continue;
            }
            
            try {
                const convertedValue = this.performConversion(numValue, category, fromUnit, toUnit);
                const formattedValue = this.formatNumber(convertedValue);
                results.push(formattedValue);
            } catch (error) {
                results.push('转换错误');
            }
        }
        
        this.domCache.batchOutput.value = results.join('\n');
    }

    toggleTheme() {
        const themes = ['auto', 'light', 'dark'];
        const currentIndex = themes.indexOf(this.appState.theme);
        this.appState.theme = themes[(currentIndex + 1) % themes.length];
        this.appState.saveSettings();
        this.applyTheme();
    }

    applyTheme() {
        const body = document.body;
        body.classList.remove('theme-light', 'theme-dark', 'theme-auto');
        body.classList.add(`theme-${this.appState.theme}`);
        
        const themeIcon = this.domCache.themeToggle.querySelector('i');
        const icons = { auto: 'fa-adjust', light: 'fa-sun', dark: 'fa-moon' };
        themeIcon.className = `fas ${icons[this.appState.theme]}`;
    }

    updateHistory() {
        if (!this.domCache.historyList) return;
        
        // 清空历史列表
        while (this.domCache.historyList.firstChild) {
            this.domCache.historyList.removeChild(this.domCache.historyList.firstChild);
        }
        
        if (this.appState.history.length === 0) {
            const emptyDiv = document.createElement('div');
            emptyDiv.className = 'empty-state';
            emptyDiv.textContent = '暂无历史记录';
            this.domCache.historyList.appendChild(emptyDiv);
            return;
        }
        
        this.appState.history.forEach(item => {
            this.domCache.historyList.appendChild(this.createHistoryItem(item));
        });
    }

    createHistoryItem(item) {
        const div = document.createElement('div');
        div.className = 'history-item';
        
        // 创建历史内容容器
        const contentDiv = document.createElement('div');
        contentDiv.className = 'history-content';
        
        const conversionDiv = document.createElement('div');
        conversionDiv.className = 'history-conversion';
        conversionDiv.textContent = item.name;
        
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'history-category';
        categoryDiv.textContent = UNIT_DATA[item.category].name;
        
        const timeDiv = document.createElement('div');
        timeDiv.className = 'history-time';
        timeDiv.textContent = this.formatTime(item.timestamp);
        
        contentDiv.appendChild(conversionDiv);
        contentDiv.appendChild(categoryDiv);
        contentDiv.appendChild(timeDiv);
        
        // 创建操作按钮容器
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'history-actions';
        
        const useBtn = document.createElement('button');
        useBtn.className = 'btn-icon';
        useBtn.title = '使用此转换';
        useBtn.innerHTML = '<i class="fas fa-redo"></i>';
        useBtn.addEventListener('click', () => this.useHistoryItem(item.id));
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn-icon';
        removeBtn.title = '删除';
        removeBtn.innerHTML = '<i class="fas fa-trash"></i>';
        removeBtn.addEventListener('click', () => this.removeHistoryItem(item.id));
        
        actionsDiv.appendChild(useBtn);
        actionsDiv.appendChild(removeBtn);
        
        div.appendChild(contentDiv);
        div.appendChild(actionsDiv);
        
        return div;
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        
        if (diff < 60000) return '刚刚';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
        return date.toLocaleDateString('zh-CN');
    }

    useHistoryItem(id) {
        const item = this.appState.history.find(h => h.id === id);
        if (item) {
            this.switchCategory(item.category);
            setTimeout(() => {
                this.domCache.inputUnit.value = item.fromUnit;
                this.domCache.outputUnit.value = item.toUnit;
                this.domCache.inputValue.value = item.inputValue;
                this.convert();
            }, 100);
        }
    }

    removeHistoryItem(id) {
        this.appState.history = this.appState.history.filter(h => h.id !== id);
        this.appState.saveHistory();
        this.updateHistory();
    }

    clearHistory() {
        if (confirm('确定要清空所有历史记录吗？')) {
            this.appState.history = [];
            this.appState.saveHistory();
            this.updateHistory();
            this.showToast('历史记录已清空');
        }
    }

    updateFavorites() {
        if (!this.domCache.favoritesList) return;
        
        // 清空收藏列表
        while (this.domCache.favoritesList.firstChild) {
            this.domCache.favoritesList.removeChild(this.domCache.favoritesList.firstChild);
        }
        
        if (this.appState.favorites.length === 0) {
            const emptyDiv = document.createElement('div');
            emptyDiv.className = 'empty-state';
            emptyDiv.textContent = '暂无收藏';
            this.domCache.favoritesList.appendChild(emptyDiv);
            return;
        }
        
        this.appState.favorites.forEach(item => {
            this.domCache.favoritesList.appendChild(this.createFavoriteItem(item));
        });
    }

    createFavoriteItem(item) {
        const div = document.createElement('div');
        div.className = 'favorite-item';
        
        // 创建收藏内容容器
        const contentDiv = document.createElement('div');
        contentDiv.className = 'favorite-content';
        
        const conversionDiv = document.createElement('div');
        conversionDiv.className = 'favorite-conversion';
        conversionDiv.textContent = item.name;
        
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'favorite-category';
        categoryDiv.textContent = UNIT_DATA[item.category].name;
        
        contentDiv.appendChild(conversionDiv);
        contentDiv.appendChild(categoryDiv);
        
        // 创建操作按钮容器
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'favorite-actions';
        
        const useBtn = document.createElement('button');
        useBtn.className = 'btn-icon';
        useBtn.title = '使用此转换';
        useBtn.innerHTML = '<i class="fas fa-redo"></i>';
        useBtn.addEventListener('click', () => this.useFavoriteItem(item.id));
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn-icon';
        removeBtn.title = '删除';
        removeBtn.innerHTML = '<i class="fas fa-trash"></i>';
        removeBtn.addEventListener('click', () => this.removeFavoriteItem(item.id));
        
        actionsDiv.appendChild(useBtn);
        actionsDiv.appendChild(removeBtn);
        
        div.appendChild(contentDiv);
        div.appendChild(actionsDiv);
        
        return div;
    }

    useFavoriteItem(id) {
        const item = this.appState.favorites.find(f => f.id === id);
        if (item) {
            this.switchCategory(item.category);
            setTimeout(() => {
                this.domCache.inputUnit.value = item.fromUnit;
                this.domCache.outputUnit.value = item.toUnit;
                this.domCache.inputValue.value = item.inputValue;
                this.convert();
            }, 100);
        }
    }

    removeFavoriteItem(id) {
        this.appState.favorites = this.appState.favorites.filter(f => f.id !== id);
        this.appState.saveFavorites();
        this.updateFavorites();
    }

    clearFavorites() {
        if (confirm('确定要清空所有收藏吗？')) {
            this.appState.favorites = [];
            this.appState.saveFavorites();
            this.updateFavorites();
            this.showToast('收藏已清空');
        }
    }

    handleKeyboard(e) {
        // Ctrl/Cmd + Enter: 转换
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            this.convert();
        }
        
        // Ctrl/Cmd + S: 交换单位
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            this.swapUnits();
        }
        
        // Ctrl/Cmd + C: 复制结果
        if ((e.ctrlKey || e.metaKey) && e.key === 'c' && e.target !== this.domCache.inputValue) {
            e.preventDefault();
            this.copyResult();
        }
        
        // Escape: 清空输入
        if (e.key === 'Escape') {
            this.clearInput();
        }
        
        // 数字键切换分类
        if (e.key >= '1' && e.key <= '3' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT') {
            const categories = ['weight', 'length', 'temperature'];
            const index = parseInt(e.key) - 1;
            if (categories[index]) {
                this.switchCategory(categories[index]);
            }
        }
    }

    openSettings() {
        this.domCache.settingsModal.style.display = 'flex';
        this.domCache.precisionSlider.value = this.appState.precision;
        this.domCache.precisionValue.textContent = this.appState.precision;
    }

    closeSettings() {
        this.domCache.settingsModal.style.display = 'none';
    }

    showToast(message) {
        // 移除现有的toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }
        
        // 创建新的toast
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        
        // 添加样式
        Object.assign(toast.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'var(--primary-color)',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: '10000',
            fontSize: '14px',
            fontWeight: '500',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease'
        });
        
        document.body.appendChild(toast);
        
        // 动画显示
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
        }, 10);
        
        // 3秒后移除
        setTimeout(() => {
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    destroy() {
        // 清理事件监听器和资源
        document.removeEventListener('keydown', this.handleKeyboard);
        // 其他清理工作...
    }
}

// 初始化应用
let converter;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        converter = new UnitConverter();
    });
} else {
    converter = new UnitConverter();
}

// 主题自动切换
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (converter && converter.appState.theme === 'auto') {
            converter.applyTheme();
        }
    });
}

// Service Worker 注册
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// 导出到全局作用域以便调试
window.converter = converter;