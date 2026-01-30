var Game = (function () {
  'use strict';

  var state = {
    currentState: GAME_STATES.PLAYING,
    donuts: [],
    boxes: [],
    currentBoxIndex: 0,
    donutsInCurrentBox: 0,
    totalPackedDonuts: 0,
    isAnimating: false,
  };

  var elements = {
    header: null,
    boxesContainer: null,
    donutsContainer: null,
    questionSection: null,
    answerInput: null,
    submitBtn: null,
  };

  function init() {
    cacheElements();
    createDonuts();
    createFirstBox();
    bindEvents();
  }

  function cacheElements() {
    elements.header = Utils.getElementById('gameHeader');
    elements.boxesContainer = Utils.getElementById('boxesContainer');
    elements.donutsContainer = Utils.getElementById('donutsContainer');
    elements.questionSection = Utils.getElementById('questionSection');
    elements.answerInput = Utils.getElementById('answerInput');
    elements.submitBtn = Utils.getElementById('submitBtn');
    elements.inputWrapper = Utils.getElementById('inputWrapper');
  }

  function createDonuts() {
    var positions = Utils.generateDonutPositions(GAME_CONFIG.TOTAL_DONUTS, {
      width: 600,
      height: 300,
    });

    for (var i = 0; i < GAME_CONFIG.TOTAL_DONUTS; i++) {
      var donut = Utils.createElement('div', {
        className: 'donut',
        attributes: {
          'data-index': i,
        },
        styles: {
          left: positions[i].x + 'px',
          top: positions[i].y + 'px',
        },
      });

      state.donuts.push({
        element: donut,
        index: i,
        packed: false,
        position: positions[i],
      });

      elements.donutsContainer.appendChild(donut);
    }
  }

  function createFirstBox() {
    var boxWrapper = createBoxElement(0);
    elements.boxesContainer.appendChild(boxWrapper);
    state.boxes.push({
      element: boxWrapper,
      donuts: [],
      closed: false,
    });

    setTimeout(function () {
      var box = boxWrapper.querySelector('.box');
      Utils.addClass(box, 'visible');
    }, 100);
  }

  /**
   * Create a box element
   * @param {number} index - Box index
   * @returns {HTMLElement}
   */
  function createBoxElement(index) {
    var wrapper = Utils.createElement('div', {
      className: 'box-wrapper',
      attributes: {
        'data-box-index': index,
      },
    });

    var box = Utils.createElement('div', {
      className: 'box',
    });

    var donutsContainer = Utils.createElement('div', {
      className: 'box-donuts',
    });

    var numbersContainer = Utils.createElement('div', {
      className: 'box-numbers',
    });

    box.appendChild(donutsContainer);
    wrapper.appendChild(numbersContainer);
    wrapper.appendChild(box);

    return wrapper;
  }

  function bindEvents() {
    elements.donutsContainer.addEventListener('click', handleDonutClick);
    elements.answerInput.addEventListener('input', handleInputChange);
    elements.submitBtn.addEventListener('click', handleSubmit);
  }

  /**
   * Handle donut click
   * @param {Event} e
   */
  function handleDonutClick(e) {
    if (state.isAnimating || state.currentState !== GAME_STATES.PLAYING) {
      return;
    }

    var donutEl = e.target;
    if (
      !Utils.hasClass(donutEl, 'donut') ||
      Utils.hasClass(donutEl, 'packed')
    ) {
      return;
    }

    var index = parseInt(donutEl.getAttribute('data-index'), 10);
    var donut = state.donuts[index];

    if (donut.packed) {
      return;
    }

    flyDonutToBox(donut);
  }

  /**
   * Animate donut flying to box
   * @param {Object} donut - Donut object
   */
  function flyDonutToBox(donut) {
    state.isAnimating = true;
    disableAllDonuts();

    var currentBox = state.boxes[state.currentBoxIndex];
    var boxWrapper = currentBox.element;
    var slotIndex = state.donutsInCurrentBox;

    var targetPos = Utils.calculateBoxSlotPosition(
      donut.element,
      boxWrapper,
      slotIndex
    );

    Utils.addClass(donut.element, 'flying');
    Utils.setStyles(donut.element, {
      left: targetPos.x + 'px',
      top: targetPos.y + 'px',
      transform: 'scale(0.8)',
    });

    setTimeout(function () {
      donut.packed = true;
      Utils.addClass(donut.element, 'packed');

      addDonutToBox(currentBox, slotIndex);
      state.donutsInCurrentBox++;
      state.totalPackedDonuts++;

      if (state.donutsInCurrentBox >= GAME_CONFIG.DONUTS_PER_BOX) {
        closeBoxAndShowNext();
      } else {
        state.isAnimating = false;
        enableUnpackedDonuts();
      }
    }, GAME_CONFIG.DONUT_FLY_DURATION);
  }

  /**
   * Add visual donut to box
   * @param {Object} box - Box object
   * @param {number} slotIndex - Slot index
   */
  function addDonutToBox(box, slotIndex) {
    var donutsContainer = box.element.querySelector('.box-donuts');
    var boxDonut = Utils.createElement('div', {
      className: 'box-donut',
    });
    donutsContainer.appendChild(boxDonut);
    box.donuts.push(boxDonut);
  }

  function closeBoxAndShowNext() {
    var currentBox = state.boxes[state.currentBoxIndex];
    var boxEl = currentBox.element.querySelector('.box');

    Utils.addClass(boxEl, 'closed');
    currentBox.closed = true;

    if (state.totalPackedDonuts >= GAME_CONFIG.TOTAL_DONUTS) {
      setTimeout(function () {
        showQuestionPhase();
      }, 500);
      return;
    }

    setTimeout(function () {
      slideBoxesAndAddNew();
    }, 300);
  }

  function slideBoxesAndAddNew() {
    state.currentBoxIndex++;
    state.donutsInCurrentBox = 0;

    var newBoxWrapper = createBoxElement(state.currentBoxIndex);
    elements.boxesContainer.appendChild(newBoxWrapper);

    state.boxes.push({
      element: newBoxWrapper,
      donuts: [],
      closed: false,
    });

    setTimeout(function () {
      var newBox = newBoxWrapper.querySelector('.box');
      Utils.addClass(newBox, 'visible');

      setTimeout(function () {
        state.isAnimating = false;
        enableUnpackedDonuts();
      }, GAME_CONFIG.BOX_FADE_DURATION);
    }, 100);
  }

  function disableAllDonuts() {
    state.donuts.forEach(function (donut) {
      Utils.addClass(donut.element, 'disabled');
    });
  }

  function enableUnpackedDonuts() {
    state.donuts.forEach(function (donut) {
      if (!donut.packed) {
        Utils.removeClass(donut.element, 'disabled');
      }
    });
  }

  function showQuestionPhase() {
    state.currentState = GAME_STATES.QUESTION;
    state.isAnimating = false;

    Utils.addClass(elements.header, 'hidden');
    Utils.addClass(elements.donutsContainer, 'hidden');

    elements.boxesContainer.style.top = '60px';

    setTimeout(function () {
      Utils.addClass(elements.questionSection, 'visible');
      elements.answerInput.focus();
    }, 300);
  }

  /**
   * Handle input change
   * @param {Event} e
   */
  function handleInputChange(e) {
    var value = e.target.value.replace(/[^0-9]/g, '');
    e.target.value = value;

    Utils.removeClass(elements.answerInput, 'error');
    Utils.removeClass(elements.submitBtn, 'error');

    if (value.length > 0) {
      elements.submitBtn.disabled = false;
    } else {
      elements.submitBtn.disabled = true;
    }
  }

  function handleSubmit() {
    if (state.isAnimating || elements.submitBtn.disabled) {
      return;
    }

    var answer = parseInt(elements.answerInput.value, 10);

    if (answer === GAME_CONFIG.CORRECT_ANSWER) {
      showSuccess();
    } else {
      showError();
    }
  }

  function showError() {
    state.currentState = GAME_STATES.ERROR;
    state.isAnimating = true;

    Utils.addClass(elements.answerInput, 'error');
    Utils.addClass(elements.submitBtn, 'error');

    showCountingNumbers();
  }

  function showCountingNumbers() {
    var numberIndex = 1;
    var boxIndex = 0;

    function showNextNumber() {
      if (boxIndex >= state.boxes.length) {
        setTimeout(function () {
          resetForRetry();
        }, 1000);
        return;
      }

      var box = state.boxes[boxIndex];
      var numbersContainer = box.element.querySelector('.box-numbers');

      for (var i = 0; i < GAME_CONFIG.DONUTS_PER_BOX; i++) {
        (function (num, delay) {
          setTimeout(function () {
            var numberEl = Utils.createElement('span', {
              className: 'box-number',
              text: num.toString(),
            });
            numbersContainer.appendChild(numberEl);

            setTimeout(function () {
              Utils.addClass(numberEl, 'visible');
            }, 50);
          }, delay);
        })(numberIndex, i * GAME_CONFIG.NUMBER_APPEAR_DELAY);
        numberIndex++;
      }

      boxIndex++;
      setTimeout(
        showNextNumber,
        GAME_CONFIG.DONUTS_PER_BOX * GAME_CONFIG.NUMBER_APPEAR_DELAY
      );
    }

    showNextNumber();
  }

  function resetForRetry() {
    state.boxes.forEach(function (box) {
      var numbersContainer = box.element.querySelector('.box-numbers');
      numbersContainer.innerHTML = '';
    });

    elements.answerInput.value = '';
    elements.answerInput.focus();
    Utils.removeClass(elements.answerInput, 'error');
    Utils.removeClass(elements.submitBtn, 'error');
    elements.submitBtn.disabled = true;

    state.currentState = GAME_STATES.QUESTION;
    state.isAnimating = false;
  }

  function showSuccess() {
    state.currentState = GAME_STATES.SUCCESS;

    Utils.addClass(elements.answerInput, 'success');
    Utils.addClass(elements.submitBtn, 'success');
    elements.submitBtn.disabled = true;
  }

  function reset() {
    state = {
      currentState: GAME_STATES.PLAYING,
      donuts: [],
      boxes: [],
      currentBoxIndex: 0,
      donutsInCurrentBox: 0,
      totalPackedDonuts: 0,
      isAnimating: false,
    };

    elements.boxesContainer.innerHTML = '';
    elements.donutsContainer.innerHTML = '';
    Utils.removeClass(elements.header, 'hidden');
    Utils.removeClass(elements.donutsContainer, 'hidden');
    Utils.removeClass(elements.questionSection, 'visible');
    Utils.removeClass(elements.answerInput, 'error');
    Utils.removeClass(elements.answerInput, 'success');
    Utils.removeClass(elements.submitBtn, 'error');
    Utils.removeClass(elements.submitBtn, 'success');
    elements.answerInput.value = '';
    elements.submitBtn.disabled = true;

    createDonuts();
    createFirstBox();
  }

  return {
    init: init,
    reset: reset,
    getState: function () {
      return state;
    },
  };
})();
