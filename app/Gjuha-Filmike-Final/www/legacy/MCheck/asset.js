/*
 * $Id: asset.js 31808 2013-03-21 10:16:35Z robertj $
 */

$(function () {
		// kill jQm handling for external links
        $("a[rel='external']").bind("tap click", function (event) {
                event.stopPropagation();
        });
});
