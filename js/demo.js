(function () {
  'use strict';

  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function prefersReducedMotion() {
    return !!(reduceQuery && reduceQuery.matches);
  }

  function forEach(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  function initTabs(list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    if (!tabs.length) {
      return;
    }

    function activate(index, moveFocus) {
      index = ((index % tabs.length) + tabs.length) % tabs.length;
      var activeTab = tabs[index];
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(tab.getAttribute('aria-controls'));
        if (panel) {
          panel.hidden = !on;
        }
      });
      if (moveFocus) {
        activeTab.focus();
      }
      var root = list.closest('.demo');
      var kind = list.getAttribute('data-tabs');
      if (!root) {
        return;
      }
      if (kind === 'app') {
        runScript(root);
      } else if (kind === 'ui') {
        snapPanel(root, activeTab);
      }
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        activate(i, false);
      });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          next = i + 1;
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          next = i - 1;
        } else if (event.key === 'Home') {
          next = 0;
        } else if (event.key === 'End') {
          next = tabs.length - 1;
        }
        if (next === null) {
          return;
        }
        event.preventDefault();
        activate(next, true);
      });
    });
  }

  function initCode(root) {
    var term = root.querySelector('[data-term]');
    var runButton = root.querySelector('[data-run]');
    if (!runButton) {
      return;
    }

    var failText = 'FAIL · total = 3 (mong đợi 6)';
    var passText = 'PASS · total = 6';
    var timer = null;

    function setState(state, text) {
      root.setAttribute('data-state', state);
      if (term) {
        term.textContent = text;
      }
    }

    setState('before', failText);

    runButton.addEventListener('click', function () {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      root.classList.remove('is-fresh');
      if (prefersReducedMotion()) {
        setState('after', passText);
        root.classList.add('is-fresh');
        return;
      }
      setState('before', 'Đang chạy…');
      timer = setTimeout(function () {
        timer = null;
        setState('after', passText);
        root.classList.add('is-fresh');
      }, 520);
    });
  }

  function runScript(root) {
    var panel = root.querySelector('.app-panel:not([hidden])');
    if (!panel) {
      return;
    }
    var steps = Array.prototype.slice.call(panel.querySelectorAll('.pipe-step'));
    if (!steps.length) {
      return;
    }
    var status = root.querySelector('[data-script-status]');
    var mode = panel.getAttribute('data-mode') || '';
    var doneText = panel.getAttribute('data-status') || ('Đã chạy kịch bản ' + mode + '.');

    if (root._appTimers) {
      root._appTimers.forEach(function (id) {
        clearTimeout(id);
      });
    }
    root._appTimers = [];
    panel.classList.remove('is-done');

    if (prefersReducedMotion()) {
      steps.forEach(function (step) {
        step.classList.remove('is-pending');
        step.classList.add('is-on');
      });
      if (status) {
        status.textContent = doneText;
      }
      return;
    }

    steps.forEach(function (step) {
      step.classList.remove('is-on');
      step.classList.add('is-pending');
    });
    if (status) {
      status.textContent = 'Đang chạy kịch bản ' + mode + '…';
    }

    steps.forEach(function (step, i) {
      root._appTimers.push(setTimeout(function () {
        step.classList.remove('is-pending');
        step.classList.add('is-on');
      }, 180 + i * 220));
    });
    root._appTimers.push(setTimeout(function () {
      panel.classList.add('is-done');
      if (status) {
        status.textContent = doneText;
      }
    }, 180 + steps.length * 220));
  }

  function initApp(root) {
    var runButton = root.querySelector('[data-script-run]');
    if (runButton) {
      runButton.addEventListener('click', function () {
        runScript(root);
      });
    }
  }

  function snapPanel(root, tab) {
    var panel = document.getElementById(tab.getAttribute('aria-controls'));
    if (!panel) {
      return;
    }
    forEach(root.querySelectorAll('.ui-panel'), function (item) {
      item.classList.remove('is-snap');
    });
    if (prefersReducedMotion()) {
      return;
    }
    void panel.offsetWidth;
    panel.classList.add('is-snap');
    if (root._snapTimer) {
      clearTimeout(root._snapTimer);
    }
    root._snapTimer = setTimeout(function () {
      panel.classList.remove('is-snap');
      root._snapTimer = null;
    }, 420);
  }

  function initUi(root) {
    var viewButtons = root.querySelectorAll('[data-view-btn]');
    forEach(viewButtons, function (button) {
      button.addEventListener('click', function () {
        var view = button.getAttribute('data-view-btn') === 'before' ? 'before' : 'after';
        root.setAttribute('data-view', view);
        forEach(viewButtons, function (item) {
          item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
        });
      });
    });
  }

  function init() {
    forEach(document.querySelectorAll('.demo'), function (demo) {
      forEach(demo.querySelectorAll('[role="tablist"]'), initTabs);
      var kind = demo.getAttribute('data-demo');
      if (kind === 'code') {
        initCode(demo);
      } else if (kind === 'app') {
        initApp(demo);
      } else if (kind === 'ui') {
        initUi(demo);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
