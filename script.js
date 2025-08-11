// 单位转换器应用 - 版本 2.0 (修复DOM空值检查)
console.log('Script.js loaded - Version 2.0 with DOM null checks');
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

    },
    fuel: {
        name: '燃油经济性',
        icon: '⛽',
        units: {
            l100km: { name: '升/100公里', factor: 1, symbol: 'L/100km' },
            mpg: { name: '英里/加仑', factor: 235.215, symbol: 'mpg' },
            kmpl: { name: '公里/升', factor: 100, symbol: 'km/L' }
        },

    }
};

// 应用状态管理
class AppState {
    constructor() {
        this.currentCategory = 'weight';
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
            this.precision = settings.precision || 6;
        } catch (e) {
            console.warn('Failed to load settings:', e);
        }
    }

    saveSettings() {
        try {
            const settings = {
                currentCategory: this.currentCategory,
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
            convertBtn: document.getElementById('convertBtn'),
            clearBtn: document.getElementById('clearBtn'),
            copyBtn: document.getElementById('copyBtn'),
            favoriteBtn: document.getElementById('favoriteBtn'),
            batchModeBtn: document.getElementById('batchModeBtn'),
            batchSection: document.getElementById('batchSection'),
            batchInput: document.getElementById('batchInput'),
            batchOutput: document.getElementById('batchOutput'),
            clearBatchBtn: document.getElementById('clearBatchBtn'),
            settingsBtn: document.getElementById('settingsBtn'),
            historyList: document.getElementById('historyList'),
            favoritesList: document.getElementById('favoritesList'),
            clearHistoryBtn: document.getElementById('clearHistoryBtn'),
            clearFavoritesBtn: document.getElementById('clearFavoritesBtn'),
            importHistoryBtn: document.getElementById('importHistoryBtn'),
            exportHistoryBtn: document.getElementById('exportHistoryBtn'),
            helpBtn: document.getElementById('helpBtn'),
            resetSettingsBtn: document.getElementById('resetSettingsBtn'),
            settingsPanel: document.getElementById('settingsPanel'),
            overlay: document.getElementById('overlay'),
            precisionSelect: document.getElementById('precisionSelect'),
            languageSelect: document.getElementById('languageSelect'),
            closeSettingsBtn: document.getElementById('closeSettingsBtn'),
            precisionSlider: document.getElementById('precisionSlider'),
            precisionValue: document.getElementById('precisionValue')
        };
        
        // 检查必需的DOM元素是否存在
        const requiredElements = ['inputValue', 'outputValue', 'inputUnit', 'outputUnit'];
        for (const elementId of requiredElements) {
            if (!this.domCache[elementId]) {
                console.warn(`Required element '${elementId}' not found in DOM`);
            }
        }
    }

    setupEventListeners() {
        // 存储事件监听器引用以便清理
        this.eventListeners = [];
        
        // 防抖处理输入事件
        this.debouncedConvert = this.debounce(() => this.convert(), 300);
        
        // 分类按钮
        this.domCache.categoryButtons.forEach(btn => {
            const handler = () => this.switchCategory(btn.dataset.category);
            btn.addEventListener('click', handler);
            this.eventListeners.push({ element: btn, event: 'click', handler });
        });

        // 移除实时转换，改为手动确认转换
        // 输入框只进行验证，不自动转换
        const inputHandler = () => {
            const value = this.domCache.inputValue?.value;
            if (value) {
                const validation = this.validateInput(value);
                if (!validation.isValid) {
                    this.domCache.inputValue.classList.add('error');
                } else {
                    this.domCache.inputValue.classList.remove('error');
                }
            }
        };
        
        if (this.domCache.inputValue) {
            this.domCache.inputValue.addEventListener('input', inputHandler);
            this.eventListeners.push({ element: this.domCache.inputValue, event: 'input', handler: inputHandler });
        }
        
        // 单位变化时清空输出，不自动转换
        const unitChangeHandler = () => {
            if (this.domCache.outputValue) {
                this.domCache.outputValue.value = '';
                this.domCache.outputValue.classList.remove('error');
            }
        };
        
        if (this.domCache.inputUnit) {
            this.domCache.inputUnit.addEventListener('change', unitChangeHandler);
            this.eventListeners.push({ element: this.domCache.inputUnit, event: 'change', handler: unitChangeHandler });
        }
        
        if (this.domCache.outputUnit) {
            this.domCache.outputUnit.addEventListener('change', unitChangeHandler);
            this.eventListeners.push({ element: this.domCache.outputUnit, event: 'change', handler: unitChangeHandler });
        }
        
        // 移除重复的eventListeners.push调用，因为上面已经单独添加了

        // 按钮事件
        const buttonHandlers = [
            { element: this.domCache.swapBtn, event: 'click', handler: () => this.swapUnits() },
            { element: this.domCache.convertBtn, event: 'click', handler: () => this.convert() },
            { element: this.domCache.clearBtn, event: 'click', handler: () => this.clearInput() },
            { element: this.domCache.copyBtn, event: 'click', handler: () => this.copyResult() },
            { element: this.domCache.favoriteBtn, event: 'click', handler: () => this.addCurrentToFavorites() },
            { element: this.domCache.batchModeBtn, event: 'click', handler: () => this.toggleBatchMode() },
            { element: this.domCache.settingsBtn, event: 'click', handler: () => this.openSettings() },
            { element: this.domCache.closeSettingsBtn, event: 'click', handler: () => this.closeSettings() },
            { element: this.domCache.clearHistoryBtn, event: 'click', handler: () => this.clearHistory() },
            { element: this.domCache.clearFavoritesBtn, event: 'click', handler: () => this.clearFavorites() },
            { element: this.domCache.importHistoryBtn, event: 'click', handler: () => this.importHistory() },
            { element: this.domCache.exportHistoryBtn, event: 'click', handler: () => this.exportHistory() },
            { element: this.domCache.helpBtn, event: 'click', handler: () => this.showKeyboardHelp() },
            { element: this.domCache.resetSettingsBtn, event: 'click', handler: () => this.resetSettings() }
        ];
        
        buttonHandlers.forEach(({ element, event, handler }) => {
            if (element) {
                element.addEventListener(event, handler);
                this.eventListeners.push({ element, event, handler });
            }
        });
        
        // 批量输入事件（使用防抖）
        if (this.domCache.batchInput) {
            const batchHandler = this.debounce(() => this.performBatchConversion(), 500);
            this.domCache.batchInput.addEventListener('input', batchHandler);
            this.eventListeners.push({ element: this.domCache.batchInput, event: 'input', handler: batchHandler });
        }
        
        // 清空批量换算按钮
        if (this.domCache.clearBatchBtn) {
            this.domCache.clearBatchBtn.addEventListener('click', () => this.clearBatchConversion());
            this.eventListeners.push({ element: this.domCache.clearBatchBtn, event: 'click', handler: () => this.clearBatchConversion() });
        }
        
        // 设置面板控件
        if (this.domCache.precisionSelect) {
            const precisionHandler = (e) => {
                this.appState.precision = e.target.value === 'auto' ? 'auto' : parseInt(e.target.value);
                this.appState.saveSettings();
                this.convert();
            };
            this.domCache.precisionSelect.addEventListener('change', precisionHandler);
            this.eventListeners.push({ element: this.domCache.precisionSelect, event: 'change', handler: precisionHandler });
        }
        
        if (this.domCache.languageSelect) {
            const languageHandler = (e) => {
                this.appState.language = e.target.value;
                this.appState.saveSettings();
                this.showToast('语言设置已保存，刷新页面生效', 'info');
            };
            this.domCache.languageSelect.addEventListener('change', languageHandler);
            this.eventListeners.push({ element: this.domCache.languageSelect, event: 'change', handler: languageHandler });
        }
        
        // 遮罩层点击关闭设置
        if (this.domCache.overlay) {
            const overlayHandler = () => this.closeSettings();
            this.domCache.overlay.addEventListener('click', overlayHandler);
            this.eventListeners.push({ element: this.domCache.overlay, event: 'click', handler: overlayHandler });
        }

        // 精度滑块
        if (this.domCache.precisionSlider) {
            const precisionHandler = (e) => {
                this.appState.precision = parseInt(e.target.value);
                if (this.domCache.precisionValue) {
                    this.domCache.precisionValue.textContent = this.appState.precision;
                }
                this.appState.saveSettings();
                this.convert();
            };
            this.domCache.precisionSlider.addEventListener('input', precisionHandler);
            this.eventListeners.push({ element: this.domCache.precisionSlider, event: 'input', handler: precisionHandler });
        }

        // 键盘事件
        this.keyboardHandler = (e) => this.handleKeyboard(e);
        document.addEventListener('keydown', this.keyboardHandler);
        this.eventListeners.push({ element: document, event: 'keydown', handler: this.keyboardHandler });

        // 设置面板点击外部关闭
        if (this.domCache.overlay) {
            const overlayHandler = (e) => {
                if (e.target === this.domCache.overlay) {
                    this.closeSettings();
                }
            };
            this.domCache.overlay.addEventListener('click', overlayHandler);
            this.eventListeners.push({ element: this.domCache.overlay, event: 'click', handler: overlayHandler });
        }
    }

    switchCategory(category) {
        this.appState.currentCategory = category;
        this.appState.saveSettings();
        this.updateCategoryButtons();
        this.updateUnitSelects();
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



    validateInput(value) {
        // 检查空值
        if (value === null || value === undefined || value === '') {
            return { valid: false, error: '请输入数值' };
        }
        
        // 转换为字符串进行进一步验证
        const strValue = String(value).trim();
        
        // 检查是否为空字符串
        if (strValue === '') {
            return { valid: false, error: '请输入数值' };
        }
        
        // 检查是否包含非法字符
        if (!/^[+-]?\d*\.?\d+([eE][+-]?\d+)?$/.test(strValue)) {
            return { valid: false, error: '请输入有效的数字格式' };
        }
        
        const numValue = parseFloat(strValue);
        
        // 检查是否为有效数字
        if (isNaN(numValue)) {
            return { valid: false, error: '输入的不是有效数字' };
        }
        
        // 检查是否为无限值
        if (!isFinite(numValue)) {
            return { valid: false, error: '数值超出有效范围' };
        }
        
        // 检查数值范围（避免过大或过小的数值）
        if (Math.abs(numValue) > 1e15) {
            return { valid: false, error: '数值过大，请输入较小的数值' };
        }
        
        if (Math.abs(numValue) < 1e-15 && numValue !== 0) {
            return { valid: false, error: '数值过小，请输入较大的数值' };
        }
        
        return { valid: true, value: numValue };
    }

    convert() {
        const inputValueStr = this.domCache.inputValue.value;
        
        // 清空之前的错误状态
        this.domCache.outputValue.classList.remove('error');
        
        // 使用增强的输入验证
        const validation = this.validateInput(inputValueStr);
        
        if (!validation.valid) {
            this.domCache.outputValue.value = '';
            this.domCache.outputValue.classList.add('error');
            this.showToast(validation.error, 'error');
            return;
        }

        const inputValue = validation.value;
        const category = this.appState.currentCategory;
        const fromUnit = this.domCache.inputUnit.value;
        const toUnit = this.domCache.outputUnit.value;
        
        // 验证单位选择
        if (!fromUnit || !toUnit) {
            this.domCache.outputValue.value = '';
            this.domCache.outputValue.classList.add('error');
            this.showToast('请选择转换单位', 'error');
            return;
        }
        
        if (fromUnit === toUnit) {
            // 相同单位直接显示结果
            this.domCache.outputValue.value = this.formatNumber(inputValue);
            return;
        }
        
        try {
            const result = this.performConversion(inputValue, category, fromUnit, toUnit);
            
            // 格式化并显示结果
            const formattedResult = this.formatNumber(result);
            this.domCache.outputValue.value = formattedResult;
            
            // 添加到历史记录
            const conversion = {
                category,
                fromUnit,
                toUnit,
                inputValue,
                outputValue: result,
                name: `${inputValue} ${UNIT_DATA[category].units[fromUnit].symbol} → ${formattedResult} ${UNIT_DATA[category].units[toUnit].symbol}`,
                timestamp: Date.now()
            };
            
            this.appState.addToHistory(conversion);
            this.updateHistory();
            
        } catch (error) {
            console.error('转换过程中发生错误:', error);
            this.domCache.outputValue.value = '';
            this.domCache.outputValue.classList.add('error');
            
            // 根据错误类型提供更具体的错误信息
            let errorMessage = '转换过程中发生错误';
            if (error.message) {
                errorMessage = error.message;
            }
            
            this.showToast(errorMessage, 'error');
        }
    }

    performConversion(value, category, fromUnit, toUnit) {
        try {
            // 验证输入参数
            if (typeof value !== 'number' || !isFinite(value)) {
                throw new Error('无效的数值输入');
            }
            
            if (!category || !fromUnit || !toUnit) {
                throw new Error('缺少必要的转换参数');
            }
            
            // 检查分类是否存在
            if (!UNIT_DATA[category]) {
                throw new Error(`不支持的转换分类: ${category}`);
            }
            
            if (category === 'temperature') {
                return this.convertTemperature(value, fromUnit, toUnit);
            } else {
                const categoryData = UNIT_DATA[category];
                
                // 检查单位是否存在
                if (!categoryData.units[fromUnit]) {
                    throw new Error(`不支持的源单位: ${fromUnit}`);
                }
                
                if (!categoryData.units[toUnit]) {
                    throw new Error(`不支持的目标单位: ${toUnit}`);
                }
                
                const fromFactor = categoryData.units[fromUnit].factor;
                const toFactor = categoryData.units[toUnit].factor;
                
                // 检查转换因子的有效性
                if (typeof fromFactor !== 'number' || typeof toFactor !== 'number' || 
                    !isFinite(fromFactor) || !isFinite(toFactor) || 
                    fromFactor <= 0 || toFactor <= 0) {
                    throw new Error('无效的转换因子');
                }
                
                const result = (value * fromFactor) / toFactor;
                
                // 验证结果的合理性
                if (!isFinite(result)) {
                    throw new Error('转换结果超出有效范围');
                }
                
                // 检查结果是否过大或过小
                if (Math.abs(result) > 1e15) {
                    throw new Error('转换结果过大');
                }
                
                if (Math.abs(result) < 1e-15 && result !== 0) {
                    throw new Error('转换结果过小');
                }
                
                return result;
            }
        } catch (error) {
            console.error('转换错误:', error.message);
            throw error; // 重新抛出错误以便上层处理
        }
    }

    convertTemperature(value, fromUnit, toUnit) {
        // 温度转换需要特殊处理，因为它们不是简单的比例关系
        try {
            // 验证输入参数
            if (typeof value !== 'number' || !isFinite(value)) {
                throw new Error('无效的温度数值');
            }
            
            if (!fromUnit || !toUnit) {
                throw new Error('缺少温度单位参数');
            }
            
            let celsius;
            
            // 先转换为摄氏度
            switch (fromUnit) {
                case 'celsius':
                    celsius = value;
                    break;
                case 'fahrenheit':
                    celsius = (value - 32) * 5/9;
                    break;
                case 'kelvin':
                    // 检查绝对零度限制
                    if (value < 0) {
                        throw new Error('开尔文温度不能小于0K');
                    }
                    celsius = value - 273.15;
                    break;
                case 'rankine':
                    // 检查绝对零度限制
                    if (value < 0) {
                        throw new Error('兰氏温度不能小于0°R');
                    }
                    celsius = (value - 491.67) * 5/9;
                    break;
                default:
                    throw new Error(`不支持的温度单位: ${fromUnit}`);
            }
            
            // 检查物理合理性（绝对零度限制）
            if (celsius < -273.15) {
                throw new Error('温度不能低于绝对零度(-273.15°C)');
            }
            
            // 再从摄氏度转换为目标单位
            let result;
            switch (toUnit) {
                case 'celsius':
                    result = celsius;
                    break;
                case 'fahrenheit':
                    result = celsius * 9/5 + 32;
                    break;
                case 'kelvin':
                    result = celsius + 273.15;
                    break;
                case 'rankine':
                    result = (celsius + 273.15) * 9/5;
                    break;
                default:
                    throw new Error(`不支持的温度单位: ${toUnit}`);
            }
            
            // 验证结果的合理性
            if (!isFinite(result)) {
                throw new Error('温度转换结果超出有效范围');
            }
            
            return result;
            
        } catch (error) {
            console.error('温度转换错误:', error.message);
            throw error; // 重新抛出错误以便上层处理
        }
    }

    formatNumber(value) {
        if (Math.abs(value) >= 1e6 || (Math.abs(value) < 0.001 && value !== 0)) {
            return value.toExponential(this.appState.precision);
        } else {
            const formatted = parseFloat(value.toFixed(this.appState.precision));
            // 根据当前语言设置格式化数字
            if (this.i18n && this.i18n.currentLanguage) {
                return formatted.toLocaleString(this.i18n.currentLanguage);
            }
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
        // 检查必要的DOM元素是否存在
        if (!this.domCache.batchSection || !this.domCache.batchModeBtn) {
            console.error('批量换算相关DOM元素未找到');
            this.showToast('批量换算功能暂时不可用', 'error');
            return;
        }
        
        const isVisible = this.domCache.batchSection.style.display !== 'none';
        this.domCache.batchSection.style.display = isVisible ? 'none' : 'block';
        
        // 更新按钮状态
        this.domCache.batchModeBtn.classList.toggle('active', !isVisible);
        
        if (!isVisible) {
            // 确保输入输出元素存在后再执行转换
            if (this.domCache.batchInput && this.domCache.batchOutput) {
                this.performBatchConversion();
            }
        }
    }

    performBatchConversion() {
        // 检查必要的DOM元素是否存在
        if (!this.domCache.batchInput || !this.domCache.batchOutput) {
            console.error('批量换算输入输出元素未找到');
            return;
        }
        
        const inputText = this.domCache.batchInput.value.trim();
        
        if (!inputText) {
            this.domCache.batchOutput.value = '';
            return;
        }
        
        const lines = inputText.split('\n');
        const results = [];
        let errorCount = 0;
        let successCount = 0;
        
        const fromUnit = this.domCache.inputUnit.value;
        const toUnit = this.domCache.outputUnit.value;
        const category = this.appState.currentCategory;
        
        // 验证单位选择
        if (!fromUnit || !toUnit) {
            this.showToast('请先选择转换单位', 'error');
            this.domCache.batchOutput.value = '错误：请先选择转换单位';
            return;
        }
        
        // 验证当前类别
        if (!category || !UNIT_DATA[category]) {
            this.showToast('请先选择单位类别', 'error');
            this.domCache.batchOutput.value = '错误：请先选择单位类别';
            return;
        }
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            const value = line.trim();
            
            // 处理空行
            if (value === '') {
                results.push('');
                continue;
            }
            
            // 使用增强的输入验证
            const validation = this.validateInput(value);
            if (!validation.valid) {
                results.push(`错误: ${validation.error}`);
                errorCount++;
                continue;
            }
            
            const numValue = parseFloat(value);
            
            // 检查数值是否有效
            if (isNaN(numValue) || !isFinite(numValue)) {
                results.push('错误: 无效数值');
                errorCount++;
                continue;
            }
            
            try {
                const convertedValue = this.performConversion(numValue, category, fromUnit, toUnit);
                if (convertedValue === null || convertedValue === undefined || isNaN(convertedValue)) {
                    results.push('转换失败');
                    errorCount++;
                } else {
                    const formattedValue = this.formatNumber(convertedValue);
                    results.push(formattedValue);
                    successCount++;
                }
            } catch (error) {
                console.error(`批量转换错误 (第${i+1}行):`, error);
                results.push(`错误: 转换失败`);
                errorCount++;
            }
        }
        
        this.domCache.batchOutput.value = results.join('\n');
        
        // 显示转换结果统计
        const totalLines = lines.filter(line => line.trim() !== '').length;
        
        if (totalLines === 0) {
            // 没有有效输入
            return;
        }
        
        if (errorCount > 0 && successCount > 0) {
            this.showToast(`转换完成：${successCount}个成功，${errorCount}个失败`, 'warning');
        } else if (errorCount > 0 && successCount === 0) {
            this.showToast(`转换失败：${errorCount}个错误`, 'error');
        } else if (successCount > 0) {
            this.showToast(`批量转换成功：${successCount}个数值`, 'success');
        }
        
        // 在输出区域底部添加统计信息
        if (totalLines > 0) {
            const statsLine = `\n--- 转换统计：共${totalLines}行，成功${successCount}个，失败${errorCount}个 ---`;
            this.domCache.batchOutput.value += statsLine;
        }
    }
    
    clearBatchConversion() {
        // 检查DOM元素是否存在
        if (!this.domCache.batchInput || !this.domCache.batchOutput) {
            console.error('批量换算输入输出元素未找到');
            return;
        }
        
        // 清空输入和输出
        this.domCache.batchInput.value = '';
        this.domCache.batchOutput.value = '';
        
        // 显示提示
        this.showToast('批量换算已清空', 'info');
        
        // 聚焦到输入框
        this.domCache.batchInput.focus();
    }



    updateHistory() {
        if (!this.domCache.historyList) return;
        
        // 清空历史列表
        this.domCache.historyList.innerHTML = '';
        
        if (this.appState.history.length === 0) {
            const emptyDiv = document.createElement('div');
            emptyDiv.className = 'empty-state';
            emptyDiv.innerHTML = '<span class="empty-icon" aria-hidden="true">📝</span><p class="empty-text">暂无历史记录</p>';
            this.domCache.historyList.appendChild(emptyDiv);
            return;
        }
        
        // 使用文档片段优化DOM操作
        const fragment = this.createDocumentFragment(this.appState.history, (item) => this.createHistoryItem(item));
        this.domCache.historyList.appendChild(fragment);
    }

    createHistoryItem(item) {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.setAttribute('role', 'listitem');
        div.setAttribute('aria-label', `历史记录: ${item.name}`);
        
        // 创建历史内容容器
        const contentDiv = document.createElement('div');
        contentDiv.className = 'history-content';
        contentDiv.setAttribute('role', 'group');
        contentDiv.setAttribute('aria-labelledby', `history-conversion-${item.id}`);
        
        const conversionDiv = document.createElement('div');
        conversionDiv.className = 'history-conversion';
        conversionDiv.id = `history-conversion-${item.id}`;
        conversionDiv.textContent = item.name;
        conversionDiv.setAttribute('aria-label', `转换: ${item.name}`);
        
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'history-category';
        categoryDiv.textContent = UNIT_DATA[item.category].name;
        categoryDiv.setAttribute('aria-label', `类别: ${UNIT_DATA[item.category].name}`);
        
        const timeDiv = document.createElement('div');
        timeDiv.className = 'history-time';
        timeDiv.textContent = this.formatTime(item.timestamp);
        timeDiv.setAttribute('aria-label', `时间: ${this.formatTime(item.timestamp)}`);
        
        contentDiv.appendChild(conversionDiv);
        contentDiv.appendChild(categoryDiv);
        contentDiv.appendChild(timeDiv);
        
        // 创建操作按钮容器
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'history-actions';
        actionsDiv.setAttribute('role', 'group');
        actionsDiv.setAttribute('aria-label', '历史记录操作');
        
        const useBtn = document.createElement('button');
        useBtn.className = 'btn-icon';
        useBtn.title = '使用此转换';
        useBtn.setAttribute('aria-label', `使用转换: ${item.name}`);
        useBtn.innerHTML = '<i class="fas fa-redo"></i>';
        useBtn.addEventListener('click', () => this.useHistoryItem(item.id));
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn-icon';
        removeBtn.title = '删除';
        removeBtn.setAttribute('aria-label', `删除历史记录: ${item.name}`);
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
        this.domCache.favoritesList.innerHTML = '';
        
        if (this.appState.favorites.length === 0) {
            const emptyDiv = document.createElement('div');
            emptyDiv.className = 'empty-state';
            emptyDiv.innerHTML = '<span class="empty-icon" aria-hidden="true">⭐</span><p class="empty-text">暂无收藏项目</p>';
            this.domCache.favoritesList.appendChild(emptyDiv);
            return;
        }
        
        // 使用文档片段优化DOM操作
        const fragment = this.createDocumentFragment(this.appState.favorites, (item) => this.createFavoriteItem(item));
        this.domCache.favoritesList.appendChild(fragment);
    }

    createFavoriteItem(item) {
        const div = document.createElement('div');
        div.className = 'favorite-item';
        div.setAttribute('role', 'listitem');
        div.setAttribute('aria-label', `收藏项目: ${item.name}`);
        
        // 创建收藏内容容器
        const contentDiv = document.createElement('div');
        contentDiv.className = 'favorite-content';
        contentDiv.setAttribute('role', 'group');
        contentDiv.setAttribute('aria-labelledby', `favorite-conversion-${item.id}`);
        
        const conversionDiv = document.createElement('div');
        conversionDiv.className = 'favorite-conversion';
        conversionDiv.id = `favorite-conversion-${item.id}`;
        conversionDiv.textContent = item.name;
        conversionDiv.setAttribute('aria-label', `转换: ${item.name}`);
        
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'favorite-category';
        categoryDiv.textContent = UNIT_DATA[item.category].name;
        categoryDiv.setAttribute('aria-label', `类别: ${UNIT_DATA[item.category].name}`);
        
        contentDiv.appendChild(conversionDiv);
        contentDiv.appendChild(categoryDiv);
        
        // 创建操作按钮容器
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'favorite-actions';
        actionsDiv.setAttribute('role', 'group');
        actionsDiv.setAttribute('aria-label', '收藏项目操作');
        
        const useBtn = document.createElement('button');
        useBtn.className = 'btn-icon';
        useBtn.title = '使用此转换';
        useBtn.setAttribute('aria-label', `使用转换: ${item.name}`);
        useBtn.innerHTML = '<i class="fas fa-redo"></i>';
        useBtn.addEventListener('click', () => this.useFavoriteItem(item.id));
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn-icon';
        removeBtn.title = '删除';
        removeBtn.setAttribute('aria-label', `删除收藏: ${item.name}`);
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
            this.showToast('收藏已清空', 'success');
        }
    }
    
    importHistory() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const data = JSON.parse(event.target.result);
                        if (Array.isArray(data)) {
                            this.appState.history = data;
                            this.appState.saveHistory();
                            this.updateHistory();
                            this.showToast('历史记录导入成功', 'success');
                        } else {
                            this.showToast('文件格式错误', 'error');
                        }
                    } catch (error) {
                        this.showToast('文件解析失败', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }
    
    exportHistory() {
        if (this.appState.history.length === 0) {
            this.showToast('暂无历史记录可导出', 'warning');
            return;
        }
        
        const data = JSON.stringify(this.appState.history, null, 2);
        const blob = new Blob([data], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `unit-converter-history-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
        this.showToast('历史记录导出成功', 'success');
    }
    
    resetSettings() {
        if (confirm('确定要重置所有设置吗？这将清除所有数据并恢复默认设置。')) {
            // 清除所有本地存储数据
            localStorage.removeItem('unitConverterSettings');
            localStorage.removeItem('unitConverterHistory');
            localStorage.removeItem('unitConverterFavorites');
            
            // 重新初始化应用状态
            this.appState = new AppState();
            
            // 重新应用设置
            this.switchCategory(this.appState.currentCategory);
            this.updateHistory();
            this.updateFavorites();
            
            // 清空输入
            this.clearInput();
            
            this.showToast('设置已重置', 'success');
        }
    }

    handleKeyboard(e) {
        // Enter键: 转换（在输入框中）
        if (e.key === 'Enter' && e.target === this.domCache.inputValue) {
            e.preventDefault();
            this.convert();
            return;
        }
        
        // Ctrl/Cmd + Enter: 转换（全局）
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            this.convert();
            return;
        }
        
        // Ctrl/Cmd + S: 交换单位
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            this.swapUnits();
            return;
        }
        
        // Ctrl/Cmd + C: 复制结果
        if ((e.ctrlKey || e.metaKey) && e.key === 'c' && e.target !== this.domCache.inputValue) {
            e.preventDefault();
            this.copyResult();
            return;
        }
        
        // Ctrl/Cmd + B: 切换批量模式
        if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
            e.preventDefault();
            this.toggleBatchMode();
            return;
        }
        

        
        // Ctrl/Cmd + F: 添加到收藏
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            e.preventDefault();
            this.addCurrentToFavorites();
            return;
        }
        
        // Escape: 清空输入或关闭模态框
        if (e.key === 'Escape') {
            if (this.domCache.settingsPanel && this.domCache.settingsPanel.classList.contains('active')) {
                this.closeSettings();
            } else {
                this.clearInput();
            }
            return;
        }
        
        // Enter: 在输入框中触发转换
        if (e.key === 'Enter' && e.target === this.domCache.inputValue) {
            e.preventDefault();
            this.convert();
            return;
        }
        
        // 数字键切换分类（扩展到所有分类）
        if (e.key >= '1' && e.key <= '9' && !e.ctrlKey && !e.metaKey && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            const categories = Object.keys(UNIT_DATA);
            const index = parseInt(e.key) - 1;
            if (categories[index]) {
                this.switchCategory(categories[index]);
                this.showToast(`切换到${UNIT_DATA[categories[index]].name}分类`, 'info');
            }
            return;
        }
        
        // Tab键增强导航
        if (e.key === 'Tab') {
            const focusableElements = [
                this.domCache.inputValue,
                this.domCache.inputUnit,
                this.domCache.outputUnit,
                ...this.domCache.categoryButtons
            ];
            
            const currentIndex = focusableElements.indexOf(document.activeElement);
            if (currentIndex !== -1) {
                e.preventDefault();
                const nextIndex = e.shiftKey 
                    ? (currentIndex - 1 + focusableElements.length) % focusableElements.length
                    : (currentIndex + 1) % focusableElements.length;
                focusableElements[nextIndex].focus();
            }
            return;
        }
        
        // 方向键导航分类按钮
        if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && e.target.classList.contains('category-btn')) {
            e.preventDefault();
            const buttons = Array.from(this.domCache.categoryButtons);
            const currentIndex = buttons.indexOf(e.target);
            
            if (currentIndex !== -1) {
                const nextIndex = e.key === 'ArrowRight'
                    ? (currentIndex + 1) % buttons.length
                    : (currentIndex - 1 + buttons.length) % buttons.length;
                buttons[nextIndex].focus();
                buttons[nextIndex].click();
            }
            return;
        }
        
        // F1: 显示键盘快捷键帮助
        if (e.key === 'F1') {
            e.preventDefault();
            this.showKeyboardHelp();
            return;
        }
    }
    
    showKeyboardHelp() {
        this.showHelpModal();
    }

    showHelpModal() {
        // 创建帮助模态框
        const helpModal = document.createElement('div');
        helpModal.className = 'help-modal';
        helpModal.innerHTML = `
            <div class="help-modal-content">
                <div class="help-modal-header">
                    <h3 class="help-modal-title">📖 键盘快捷键帮助</h3>
                    <button class="help-close-btn" aria-label="关闭帮助">
                        <span class="close-icon">✕</span>
                    </button>
                </div>
                <div class="help-modal-body">
                    <div class="help-section">
                        <h4 class="help-section-title">🔄 转换操作</h4>
                        <div class="help-item">
                            <kbd>Ctrl</kbd> + <kbd>Enter</kbd>
                            <span>执行转换</span>
                        </div>
                        <div class="help-item">
                            <kbd>Ctrl</kbd> + <kbd>S</kbd>
                            <span>交换单位</span>
                        </div>
                        <div class="help-item">
                            <kbd>Ctrl</kbd> + <kbd>C</kbd>
                            <span>复制结果</span>
                        </div>
                    </div>
                    <div class="help-section">
                        <h4 class="help-section-title">⚙️ 功能操作</h4>
                        <div class="help-item">
                            <kbd>Ctrl</kbd> + <kbd>B</kbd>
                            <span>切换批量模式</span>
                        </div>

                        <div class="help-item">
                            <kbd>Ctrl</kbd> + <kbd>F</kbd>
                            <span>添加到收藏</span>
                        </div>
                    </div>
                    <div class="help-section">
                        <h4 class="help-section-title">🧭 导航操作</h4>
                        <div class="help-item">
                            <kbd>1</kbd> - <kbd>9</kbd>
                            <span>切换分类</span>
                        </div>
                        <div class="help-item">
                            <kbd>Tab</kbd>
                            <span>导航元素</span>
                        </div>
                        <div class="help-item">
                            <kbd>方向键</kbd>
                            <span>导航分类</span>
                        </div>
                        <div class="help-item">
                            <kbd>Escape</kbd>
                            <span>清空输入/关闭</span>
                        </div>
                        <div class="help-item">
                            <kbd>F1</kbd>
                            <span>显示此帮助</span>
                        </div>
                    </div>
                </div>
                <div class="help-modal-footer">
                    <p class="help-tip">💡 提示：按 <kbd>Escape</kbd> 键可快速关闭此帮助窗口</p>
                </div>
            </div>
        `;

        // 添加到页面
        document.body.appendChild(helpModal);

        // 添加事件监听器
        const closeBtn = helpModal.querySelector('.help-close-btn');
        const closeModal = () => {
            helpModal.remove();
            document.removeEventListener('keydown', escapeHandler);
        };

        // 点击关闭按钮
        closeBtn.addEventListener('click', closeModal);

        // 点击模态框外部关闭
        helpModal.addEventListener('click', (e) => {
            if (e.target === helpModal) {
                closeModal();
            }
        });

        // ESC键关闭
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
            }
        };
        document.addEventListener('keydown', escapeHandler);

        // 显示动画
        setTimeout(() => {
            helpModal.classList.add('show');
        }, 10);
    }

    openSettings() {
        // 显示设置面板和遮罩层
        if (this.domCache.settingsPanel) {
            this.domCache.settingsPanel.classList.add('active');
        }
        if (this.domCache.overlay) {
            this.domCache.overlay.classList.add('active');
        }
        
        // 同步当前设置值到控件
        if (this.domCache.precisionSelect) {
            this.domCache.precisionSelect.value = this.appState.precision.toString();
        }
        if (this.domCache.languageSelect) {
            this.domCache.languageSelect.value = this.appState.language;
        }
        if (this.domCache.precisionSlider) {
            this.domCache.precisionSlider.value = this.appState.precision;
        }
        if (this.domCache.precisionValue) {
            this.domCache.precisionValue.textContent = this.appState.precision;
        }
    }

    closeSettings() {
        // 隐藏设置面板和遮罩层
        if (this.domCache.settingsPanel) {
            this.domCache.settingsPanel.classList.remove('active');
        }
        if (this.domCache.overlay) {
            this.domCache.overlay.classList.remove('active');
        }
    }

    showToast(message, type = 'info') {
        // 移除现有的toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }
        
        // 创建新的toast
        const toast = document.createElement('div');
        toast.className = 'toast';
        
        // 根据类型设置图标和颜色
        const typeConfig = {
            success: { icon: '✅', bgColor: '#10b981', lightColor: '#d1fae5' },
            error: { icon: '❌', bgColor: '#ef4444', lightColor: '#fee2e2' },
            warning: { icon: '⚠️', bgColor: '#f59e0b', lightColor: '#fef3c7' },
            info: { icon: 'ℹ️', bgColor: '#3b82f6', lightColor: '#dbeafe' }
        };
        
        const config = typeConfig[type] || typeConfig.info;
        
        // 创建主容器
        const container = document.createElement('div');
        container.style.cssText = `
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 12px;
            width: 100%;
        `;
        
        // 创建内容容器
        const content = document.createElement('div');
        content.style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
            flex: 1;
        `;
        
        // 添加图标
        const icon = document.createElement('span');
        icon.textContent = config.icon;
        icon.style.cssText = `
            font-size: 18px;
            flex-shrink: 0;
        `;
        
        // 添加消息文本
        const text = document.createElement('span');
        text.textContent = message;
        text.style.cssText = `
            line-height: 1.4;
            font-weight: 500;
        `;
        
        // 添加关闭按钮
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '&times;';
        closeBtn.style.cssText = `
            background: none;
            border: none;
            font-size: 18px;
            color: #6b7280;
            cursor: pointer;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: all 0.2s ease;
            flex-shrink: 0;
        `;
        
        closeBtn.onmouseover = () => {
            closeBtn.style.background = '#f3f4f6';
            closeBtn.style.color = '#374151';
        };
        
        closeBtn.onmouseout = () => {
            closeBtn.style.background = 'none';
            closeBtn.style.color = '#6b7280';
        };
        
        closeBtn.onclick = () => toast.remove();
        
        content.appendChild(icon);
        content.appendChild(text);
        container.appendChild(content);
        container.appendChild(closeBtn);
        toast.appendChild(container);
        
        // 添加样式
        Object.assign(toast.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: `linear-gradient(135deg, ${config.lightColor} 0%, white 100%)`,
            color: '#1f2937',
            padding: '16px',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1), 0 4px 10px rgba(0,0,0,0.05)',
            border: `1px solid ${config.bgColor}20`,
            borderLeft: `4px solid ${config.bgColor}`,
            zIndex: '10000',
            fontSize: '14px',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            transform: 'translateX(100%) scale(0.8)',
            transition: 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            maxWidth: '350px',
            minWidth: '280px',
            backdropFilter: 'blur(10px)',
            wordWrap: 'break-word'
        });
        
        document.body.appendChild(toast);
        
        // 添加悬停效果
        toast.onmouseenter = () => {
            toast.style.transform = 'translateX(0) scale(1) translateY(-2px)';
            toast.style.boxShadow = '0 15px 30px rgba(0,0,0,0.15), 0 6px 15px rgba(0,0,0,0.08)';
        };
        
        toast.onmouseleave = () => {
            toast.style.transform = 'translateX(0) scale(1)';
            toast.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1), 0 4px 10px rgba(0,0,0,0.05)';
        };
        
        // 动画显示
        setTimeout(() => {
            toast.style.transform = 'translateX(0) scale(1)';
        }, 10);
        
        // 根据类型设置不同的显示时间
        const duration = type === 'error' ? 5000 : 4000;
        
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.transform = 'translateX(100%) scale(0.8)';
                setTimeout(() => {
                    if (toast.parentNode) {
                        toast.parentNode.removeChild(toast);
                    }
                }, 300);
            }
        }, duration);
    }

    // 防抖函数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func.apply(this, args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // 优化DOM操作 - 使用文档片段
    createDocumentFragment(items, createItemFunction) {
        const fragment = document.createDocumentFragment();
        items.forEach(item => {
            fragment.appendChild(createItemFunction(item));
        });
        return fragment;
    }
    
    // 清理资源
    destroy() {
        // 清理所有事件监听器
        if (this.eventListeners) {
            this.eventListeners.forEach(({ element, event, handler }) => {
                element.removeEventListener(event, handler);
            });
            this.eventListeners = [];
        }
        
        // 清理防抖定时器
        if (this.debouncedConvert && this.debouncedConvert.cancel) {
            this.debouncedConvert.cancel();
        }
        
        // 清理DOM缓存
        this.domCache = null;
        
        // 清理应用状态
        if (this.appState) {
            this.appState = null;
        }
        
        console.log('UnitConverter 资源已清理');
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



// Service Worker 注册
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// 全局错误处理
window.addEventListener('error', (event) => {
    console.error('全局错误:', event.error);
    if (window.converter && window.converter.showToast) {
        window.converter.showToast('应用发生错误，请刷新页面重试', 'error');
    }
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('未处理的Promise拒绝:', event.reason);
    if (window.converter && window.converter.showToast) {
        window.converter.showToast('操作失败，请重试', 'error');
    }
    event.preventDefault();
});

// 导出到全局作用域以便调试
window.converter = converter;