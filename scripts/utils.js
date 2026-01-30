/**
 * Utility Functions
 * Helper functions for DOM manipulation and animations
 */

var Utils = (function() {
    'use strict';

    /**
     * Get element by ID
     * @param {string} id - Element ID
     * @returns {HTMLElement|null}
     */
    function getElementById(id) {
        return document.getElementById(id);
    }

    /**
     * Create element with optional attributes and classes
     * @param {string} tag - HTML tag name
     * @param {Object} options - Element options
     * @returns {HTMLElement}
     */
    function createElement(tag, options) {
        options = options || {};
        var element = document.createElement(tag);
        
        if (options.className) {
            element.className = options.className;
        }
        
        if (options.id) {
            element.id = options.id;
        }
        
        if (options.text) {
            element.textContent = options.text;
        }
        
        if (options.html) {
            element.innerHTML = options.html;
        }
        
        if (options.attributes) {
            for (var attr in options.attributes) {
                if (options.attributes.hasOwnProperty(attr)) {
                    element.setAttribute(attr, options.attributes[attr]);
                }
            }
        }
        
        if (options.styles) {
            for (var style in options.styles) {
                if (options.styles.hasOwnProperty(style)) {
                    element.style[style] = options.styles[style];
                }
            }
        }
        
        return element;
    }

    /**
     * Add class to element
     * @param {HTMLElement} element
     * @param {string} className
     */
    function addClass(element, className) {
        if (element && !element.classList.contains(className)) {
            element.classList.add(className);
        }
    }

    /**
     * Remove class from element
     * @param {HTMLElement} element
     * @param {string} className
     */
    function removeClass(element, className) {
        if (element && element.classList.contains(className)) {
            element.classList.remove(className);
        }
    }

    /**
     * Toggle class on element
     * @param {HTMLElement} element
     * @param {string} className
     * @param {boolean} force
     */
    function toggleClass(element, className, force) {
        if (element) {
            element.classList.toggle(className, force);
        }
    }

    /**
     * Check if element has class
     * @param {HTMLElement} element
     * @param {string} className
     * @returns {boolean}
     */
    function hasClass(element, className) {
        return element && element.classList.contains(className);
    }

    /**
     * Get element bounding rect
     * @param {HTMLElement} element
     * @returns {DOMRect}
     */
    function getRect(element) {
        return element.getBoundingClientRect();
    }

    /**
     * Set inline styles on element
     * @param {HTMLElement} element
     * @param {Object} styles
     */
    function setStyles(element, styles) {
        for (var prop in styles) {
            if (styles.hasOwnProperty(prop)) {
                element.style[prop] = styles[prop];
            }
        }
    }

    /**
     * Animate element with CSS transition
     * @param {HTMLElement} element
     * @param {Object} styles - Target styles
     * @param {number} duration - Duration in ms
     * @param {Function} callback - Callback after animation
     */
    function animate(element, styles, duration, callback) {
        element.style.transition = 'all ' + duration + 'ms ease-in-out';
        
        setStyles(element, styles);
        
        if (callback) {
            setTimeout(callback, duration);
        }
    }

    /**
     * Fade in element
     * @param {HTMLElement} element
     * @param {number} duration - Duration in ms
     * @param {Function} callback
     */
    function fadeIn(element, duration, callback) {
        element.style.opacity = '0';
        element.style.display = 'block';
        element.style.transition = 'opacity ' + duration + 'ms ease';
        
        setTimeout(function() {
            element.style.opacity = '1';
        }, 10);
        
        if (callback) {
            setTimeout(callback, duration);
        }
    }

    /**
     * Fade out element
     * @param {HTMLElement} element
     * @param {number} duration - Duration in ms
     * @param {Function} callback
     */
    function fadeOut(element, duration, callback) {
        element.style.transition = 'opacity ' + duration + 'ms ease';
        element.style.opacity = '0';
        
        setTimeout(function() {
            element.style.display = 'none';
            if (callback) callback();
        }, duration);
    }

    /**
     * Delay execution
     * @param {number} ms - Milliseconds to delay
     * @returns {Promise}
     */
    function delay(ms) {
        return new Promise(function(resolve) {
            setTimeout(resolve, ms);
        });
    }

    /**
     * Generate random positions for donuts
     * @param {number} count - Number of positions
     * @param {Object} bounds - Container bounds
     * @returns {Array} Array of {x, y} positions
     */
    function generateDonutPositions(count, bounds) {
        var positions = [];
        
        var predefinedPositions = [
            { x: 200, y: 50 },
            { x: 40, y: 120 },
            { x: 140, y: 180 },
            { x: 280, y: 100 },
            { x: 400, y: 50 },
            { x: 260, y: 180 },
            { x: 380, y: 130 },
            { x: 340, y: 200 }
        ];
        
        for (var i = 0; i < count && i < predefinedPositions.length; i++) {
            positions.push(predefinedPositions[i]);
        }
        
        return positions;
    }

    /**
     * Calculate position for flying donut to box
     * @param {HTMLElement} donut
     * @param {HTMLElement} boxWrapper
     * @param {number} slotIndex - Which slot in the box (0 or 1)
     * @returns {Object} {x, y} target position relative to donuts container
     */
    function calculateBoxSlotPosition(donut, boxWrapper, slotIndex) {
        var boxRect = boxWrapper.getBoundingClientRect();
        var donutsContainer = donut.parentElement;
        var containerRect = donutsContainer.getBoundingClientRect();

        var slotGap = (typeof GAME_CONFIG !== 'undefined' && GAME_CONFIG.BOX_SLOT_GAP) ? GAME_CONFIG.BOX_SLOT_GAP : 8;
        var slotWidth = (typeof GAME_CONFIG !== 'undefined' && GAME_CONFIG.BOX_SLOT_WIDTH) ? GAME_CONFIG.BOX_SLOT_WIDTH : 60;
        var innerPaddingX = (typeof GAME_CONFIG !== 'undefined' && GAME_CONFIG.BOX_INNER_PADDING_X) ? GAME_CONFIG.BOX_INNER_PADDING_X : 18;
        var donutsTop = (typeof GAME_CONFIG !== 'undefined' && GAME_CONFIG.BOX_DONUTS_TOP) ? GAME_CONFIG.BOX_DONUTS_TOP : 12;

        var targetX = (boxRect.left - containerRect.left) + innerPaddingX + (slotIndex * (slotWidth + slotGap));
        var targetY = (boxRect.top - containerRect.top) + donutsTop;

        return {
            x: targetX,
            y: targetY
        };
    }

    return {
        getElementById: getElementById,
        createElement: createElement,
        addClass: addClass,
        removeClass: removeClass,
        toggleClass: toggleClass,
        hasClass: hasClass,
        getRect: getRect,
        setStyles: setStyles,
        animate: animate,
        fadeIn: fadeIn,
        fadeOut: fadeOut,
        delay: delay,
        generateDonutPositions: generateDonutPositions,
        calculateBoxSlotPosition: calculateBoxSlotPosition
    };
})();
