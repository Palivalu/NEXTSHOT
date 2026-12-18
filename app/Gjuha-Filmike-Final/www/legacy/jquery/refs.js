/*
 * Reference handling. Requires jquery.cluetip.
 */

$(function() {
	// cluetip configuration
	var cluetipConfig = {
		waitImage: false,
		activation: 'click',
		showTitle: false,
		splitTitle: '|',
		cluetipClass: 'default',
		arrows: false,
		width: '280px',
		positionBy: 'bottomTop'
	};
	
	$(".tip").cluetip(cluetipConfig);
	
	// deactivate cluetips on touch
	$('body').bind('touchstart', function(event) {
		event = event.originalEvent;
		var target = event.touches[0] && event.touches[0].target;
		var $target = $(target);

		if (target.nodeName !== 'A' && !$target.closest('div.cluetip').length) {
			$(document).trigger('hideCluetip');
		}
	});
});
