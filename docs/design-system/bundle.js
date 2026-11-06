/* @ds-bundle: {"format":4,"namespace":"TopSpot","components":[{"name":"Logo"},{"name":"Button"},{"name":"SwipeAction"},{"name":"Chip"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function rest(props, omit) { var o = {}; for (var k in props) { if (omit.indexOf(k) < 0) o[k] = props[k]; } return o; }

  function Logo(props) {
    var size = props.size || 24;
    return h('span', { className: cx('ts-logo', props.className), role: 'img', 'aria-label': 'top spot', style: { fontSize: size + 'px' } }, 'top spot');
  }

  function Button(props) {
    var variant = props.variant || 'primary';
    var size = props.size || 'md';
    var other = rest(props, ['variant', 'size', 'block', 'className', 'children']);
    other.type = other.type || 'button';
    other.className = cx('ts-btn', 'ts-btn-' + variant, size === 'sm' && 'ts-btn-sm', props.block && 'ts-btn-block', props.className);
    return h('button', other, props.children);
  }

  /* Icons: Phosphor (MIT), bold and fill weights. */
  var ICONS = {
    nope: function () { return h('svg', { width: 22, height: 22, viewBox: '0 0 256 256', fill: 'currentColor', 'aria-hidden': 'true' }, h('path', { d: 'M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z' })); },
    like: function () { return h('svg', { width: 28, height: 28, viewBox: '0 0 256 256', fill: 'currentColor', 'aria-hidden': 'true' }, h('path', { d: 'M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z' })); },
    must: function () { return h('svg', { width: 22, height: 22, viewBox: '0 0 256 256', fill: 'currentColor', 'aria-hidden': 'true' }, h('path', { d: 'M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z' })); },
    undo: function () { return h('svg', { width: 22, height: 22, viewBox: '0 0 256 256', fill: 'currentColor', 'aria-hidden': 'true' }, h('path', { d: 'M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z' })); }
  };
  var LABELS = { nope: 'Nope', like: 'Like', must: 'Must visit', undo: 'Undo last swipe' };

  function SwipeAction(props) {
    var action = props.action || 'like';
    var other = rest(props, ['action', 'className']);
    other.type = 'button';
    other['aria-label'] = other['aria-label'] || LABELS[action];
    other.className = cx('ts-act', 'ts-act-' + action, props.className);
    return h('button', other, ICONS[action]());
  }

  function Chip(props) {
    var other = rest(props, ['selected', 'className', 'children']);
    other.type = 'button';
    other['aria-pressed'] = props.selected ? 'true' : 'false';
    other.className = cx('ts-chip', props.className);
    return h('button', other, props.children);
  }

  window.TopSpot = Object.assign(window.TopSpot || {}, { Logo: Logo, Button: Button, SwipeAction: SwipeAction, Chip: Chip });
})();
