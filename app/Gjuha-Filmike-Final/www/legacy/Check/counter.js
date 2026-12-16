function InitializeCounter()
{
    $(".counterbox_small").each(function () {
            var counter = $(this).children(".counter_small").first();
            var minus = $(this).children(".button_minus").first();
            var zero = $(this).children(".button_zero").first();
            var value = 0;

            counter.click(function () {
                    if (value < 100 - 1) {
                        value++;
                        counter.html(value);
                    }
            });

            minus.click(function () {
                    if (value > 0) {
                        value--;
                        counter.html(value);
                    }
            });

            zero.click(function () {
                    value = 0;
                    counter.html(0);
            });
    });
}
