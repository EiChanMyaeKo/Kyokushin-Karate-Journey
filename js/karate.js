/* Top page only: welcome pop-up + "Test Your Fighting Spirit" function */

// (a) Welcome pop-up window, shown once when the top page loads
window.addEventListener('load', function () {
	alert('OSU! Welcome to my Kyokushin karate journey.\n\nFight with everything I\'ve got until the very end.');
});

// (c) My own function: takes the visitor's name and weekly training hours as input
function testFightingSpirit() {
	var name = document.getElementById('fighter-name').value.trim();
	var hours = parseFloat(document.getElementById('fighter-hours').value);
	var text = document.getElementById('spirit-text');
	var fill = document.getElementById('spirit-fill');

	if (name === '' || isNaN(hours) || hours < 0 || hours > 40) {
		text.className = 'alert';
		text.textContent = 'Please enter your name and hours between 0 and 40.';
		fill.style.width = '0%';
		return;
	}

	var perYear = Math.round(hours * 52);
	var percent = Math.min(100, Math.round((hours / 12) * 100));   // 12 h/week = full meter
	var title;
	if (hours < 2)       { title = 'White Belt Spark'; }
	else if (hours < 5)  { title = 'Dojo Regular'; }
	else if (hours < 9)  { title = 'Serious Fighter'; }
	else                 { title = 'Kyokushin Warrior'; }

	text.className = '';
	text.textContent = 'OSU, ' + name + '! ' + hours + ' h/week = ' + perYear +
		' hours of training a year. Your title: ' + title + ' (' + percent + '% spirit).';
	fill.style.width = percent + '%';
}

document.addEventListener('DOMContentLoaded', function () {
	var spiritBtn = document.getElementById('spirit-btn');
	var hoursInput = document.getElementById('fighter-hours');

	if (spiritBtn) {
		spiritBtn.addEventListener('click', testFightingSpirit);
	}
	if (hoursInput) {
		hoursInput.addEventListener('keydown', function (e) {
			if (e.key === 'Enter') {
				testFightingSpirit();
			}
		});
	}
});
