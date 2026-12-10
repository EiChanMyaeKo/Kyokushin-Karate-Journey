/* Mobile menu: opens and closes the navigation on small screens */
document.addEventListener('DOMContentLoaded', function () {
	var button = document.getElementById('mobile-navigation');
	var menu = document.getElementById('menu');
	if (!button || !menu) { return; }
	button.addEventListener('click', function () {
		menu.classList.toggle('open');
	});
});
