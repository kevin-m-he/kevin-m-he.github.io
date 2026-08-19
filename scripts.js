(function () {
	'use strict';

	var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
	var panels = tabs.map(function (t) {
		return document.getElementById(t.getAttribute('aria-controls'));
	});

	function select(index, focus) {
		tabs.forEach(function (tab, i) {
			var on = i === index;
			tab.setAttribute('aria-selected', on ? 'true' : 'false');
			tab.tabIndex = on ? 0 : -1;
			panels[i].classList.toggle('active', on);
		});
		if (focus) tabs[index].focus();
		var id = tabs[index].id.replace('tab-', '');
		if (history.replaceState) history.replaceState(null, '', '#' + id);
	}

	tabs.forEach(function (tab, i) {
		tab.addEventListener('click', function () { select(i, false); });
		tab.addEventListener('keydown', function (e) {
			var next = null;
			if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
			else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
			else if (e.key === 'Home') next = 0;
			else if (e.key === 'End') next = tabs.length - 1;
			if (next !== null) { e.preventDefault(); select(next, true); }
		});
	});

	// Abstract / details disclosures.
	document.querySelectorAll('.abstract-toggle').forEach(function (btn) {
		var target = document.getElementById(btn.getAttribute('aria-controls'));
		if (!target) return;
		btn.addEventListener('click', function () {
			var open = btn.getAttribute('aria-expanded') === 'true';
			btn.setAttribute('aria-expanded', open ? 'false' : 'true');
			if (open) target.setAttribute('hidden', 'until-found');
			else target.removeAttribute('hidden');
		});
		target.addEventListener('beforematch', function () {
			btn.setAttribute('aria-expanded', 'true');
		});
	});

	// Email addresses are stored reversed so they are not scrapable from source.
	document.querySelectorAll('.email-link').forEach(function (el) {
		var user = (el.dataset.u || '');
		var domain = (el.dataset.d || '').split('').reverse().join('');
		el.setAttribute('href', 'mailto:' + user + '@' + domain);
	});

	// Open the tab named in the URL fragment, if any.
	var initial = 0;
	var hash = location.hash.replace('#', '');
	tabs.forEach(function (tab, i) {
		if (tab.id === 'tab-' + hash) initial = i;
	});
	select(initial, false);

	document.documentElement.classList.remove('loading');
})();
