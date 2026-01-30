var GAME_CONFIG = {
  // Scene dimensions
  SCENE_WIDTH: 1024,
  SCENE_HEIGHT: 560,

  TOTAL_DONUTS: 8,
  DONUTS_PER_BOX: 2,

  // Box configuration
  BOX_WIDTH: 170,
  BOX_HEIGHT: 78,
  BOX_GAP: 20,
  BOX_SLIDE_DISTANCE: 95,

  // Box inner layout (should match CSS)
  BOX_INNER_PADDING_X: 18,
  BOX_SLOT_GAP: 8,
  BOX_SLOT_WIDTH: 60,
  BOX_DONUTS_TOP: 12,

  DONUT_FLY_DURATION: 500,
  BOX_FADE_DURATION: 1000,
  NUMBER_APPEAR_DELAY: 500,
  ERROR_FLASH_DURATION: 1000,

  // Donut hover scale
  DONUT_HOVER_SCALE: 1.2,

  CORRECT_ANSWER: 8,
};

var COLORS = {
  PRIMARY: '#56C3EA',
  PRIMARY_HOVER: '#52B9DE',
  ERROR: '#F84E5D',
  SUCCESS: '#8EBF80',
  DISABLED: '#D9D9D9',
  TEXT: '#000000',
  TEXT_WHITE: '#FFFFFF',
  HIGHLIGHT: '#56C3EA',
};

var GAME_STATES = {
  PLAYING: 'playing',
  ANIMATING: 'animating',
  QUESTION: 'question',
  ERROR: 'error',
  SUCCESS: 'success',
};

var BUTTON_STATES = {
  ACTIVE: 'active',
  HOVER: 'hover',
  ERROR: 'error',
  SUCCESS: 'success',
  DISABLED: 'disabled',
};

var INPUT_STATES = {
  ACTIVE: 'active',
  ERROR: 'error',
  SUCCESS: 'success',
};
