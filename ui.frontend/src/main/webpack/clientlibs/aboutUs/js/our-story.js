$(function () {
    $(window).ready(function () {

        if ($(window).width() >= 736) {
            window.visible_history_points = 6;
            $(".milestone-details.timeline-data").css("min-height", "880px");
        }
        else {
            window.visible_history_points = 4;
            $(".milestone-details.timeline-data").css("min-height", "420px");
        }

        // window.first_width = "yes";
        window.window_width = $(window).width();
        window.new_window_width = 0;

        $(window).resize(function () {

            if ($(window).width() >= 737) {

                window.visible_history_points = 6;

                if ($("body").hasClass('.path-about-us')) {
                    if (window_width <= 737) {
                        $(".ht-parekh-wrapper .history-point-current.history-point-active").removeClass('history-point-active');
                            $(".ht-parekh-wrapper .history-point-current").trigger('click');


                        var get_year_title = $(".year-title").text();
                        if ($(".year-number-list[data-year=" + get_year_title + "]").hasClass('milestone')) {

                            $(".history-points-milestone .year-number[data-year=" + get_year_title + "] ").removeClass('history-point-active');
                            $(".history-points-milestone .year-number[data-year=" + get_year_title + "] ").trigger('click');
                        }
                        else {

                            var get_new_year_title = $(".milestone-wrapper .year-number-list[data-year=" + get_year_title + "] ").nextAll('.milestone').first().attr('data-year');
                            $(".history-points-milestone .year-number[data-year=" + parseInt(get_new_year_title) + "]").removeClass('history-point-active');
                            $(".history-points-milestone .year-number[data-year=" + parseInt(get_new_year_title) + "]").trigger('click');

                        }
                        new_window_width = $(window).width();
                        window_width = new_window_width;
                    }
                }
            }
            else {
                window.visible_history_points = 4;
                if ($("body").hasClass('.path-about-us')) {
                    var getdeactivate_id = $(".ht-parekh-wrapper .history-point-hyphen").attr("data-year");
                    $(".ht-parekh-wrapper #year-" + getdeactivate_id).removeClass("animactive");
                    $(".ht-parekh-wrapper .history-point-hyphen").removeClass('history-point-current history-point-hyphen')
                    if (window_width >= 736) {
                        var getdeactivate_milestone_id = $(".milestone-wrapper .year-number.history-point-active").attr("data-year");

                        $(".milestone-wrapper .year-number-list[data-year=" + getdeactivate_milestone_id + "] ").trigger('click');
                        new_window_width = $(window).width();
                        window_width = new_window_width;
                    }
                }
            }
        });

        $(".ht-parekh-wrapper .year-number:nth-child(" + visible_history_points + ")").nextAll(".year-number").attr("aria-hidden", "true");
        $(".history-points-milestone  .year-number:first-child, .year-number-list:first-child").addClass('milestone');

        if (window.window_width > 768) {
            $(".year-number:first-child, .year-number:nth-child(2)").addClass('history-point-current history-point-active history-point-hyphen');
            $(".timeline-year:first-child, .timeline-year:nth-child(2)").addClass('animactive');
        }else{
            $(".year-number:first-child").addClass('history-point-current history-point-active history-point-hyphen');
            $(".timeline-year:first-child").addClass('animactive');
        }

        var trigger_control = 1;
        var trigger_m_control = 1;
        $(".slide-btn").on("click", function () {

            var get_dir = $(this).attr("data-dir");
            if ($(this).closest("section").hasClass('block-about-ht-parekh-block')) {
                if (trigger_control == 1) {
                    if (get_dir == "prev") {

                        if ($(".ht-parekh-wrapper .year-number.history-point-current").last().next(".year-number").length) {
                            $(".ht-parekh-wrapper .year-number.history-point-current").last().next().trigger('click');
                        }
                    }
                    else {
                        if ($(".ht-parekh-wrapper .year-number.history-point-current").first().prev(".year-number").length) {
                            $(".ht-parekh-wrapper .year-number.history-point-active").first().prev().trigger('click');
                        }
                    }
                }
            }
            else {
                if (trigger_m_control == 1) {
                    if (get_dir == "prev") {
                        if ($(".milestone-wrapper .year-number.history-point-current").last().next(".year-number").length) {
                            $(".milestone-wrapper .year-number.history-point-current").last().next().trigger('click');
                        }
                    }
                    else {
                        if ($(".milestone-wrapper .year-number.history-point-current").first().prev(".year-number").length) {
                            $(".milestone-wrapper .year-number.history-point-current").first().prev().trigger('click');
                        }
                    }
                }
            }
        });

        $(".ht-parekh-wrapper .year-number ").on('click', function () {
            if (trigger_control == 1 && !$(this).hasClass("history-point-active")) {
                trigger_control = 2;
                var get_card_year = $(this).attr("data-year");
                var get_prev_hidden_el = $(this).prev().attr("aria-hidden");
                var get_next_hidden_el = $(this).next().attr("aria-hidden");
                var current_width_of_el = $(this).width();

                if (get_prev_hidden_el == "true") {
                    var prev_el_length = $(this).prevAll(".year-number").length;

                    if (prev_el_length == 1) {
                        var translate_val = 1 * current_width_of_el;
                        var updated_val = translate_val;

                        $(".ht-parekh-wrapper .timeline-track").css({
                            'transform': 'translate3d(0px, 0px, 0px)'
                        });
                        $(this).prev(".year-number").attr("aria-hidden", "false");
                        $(".ht-parekh-wrapper .year-number:nth-child(" + visible_history_points + ")").nextAll(".year-number").attr("aria-hidden", "true");
                    }
                    if (prev_el_length >= 2) {

                        if (prev_el_length > 2) {
                            var new_current_width_of_el = prev_el_length * current_width_of_el;
                            var translate_val = 2 * current_width_of_el;
                            var updated_val = new_current_width_of_el - translate_val;
                            var new_visible_history_points = visible_history_points + (prev_el_length - 2);
                            $(".ht-parekh-wrapper .timeline-track").css({
                                'transform': 'translate3d(-' + updated_val + 'px, 0px, 0px)'
                            });
                            $(this).prev(".year-number").attr("aria-hidden", "false").prev(".year-number").attr("aria-hidden", "false");

                            $(".ht-parekh-wrapper .year-number:nth-child(" + new_visible_history_points + ")").nextAll(".year-number").attr("aria-hidden", "true");

                        }
                        else {
                            var translate_val = 2 * current_width_of_el;
                            var updated_val = translate_val;

                            $(".ht-parekh-wrapper .timeline-track").css({
                                'transform': 'translate3d(0px, 0px, 0px)'
                            });
                            $(this).prev(".year-number").attr("aria-hidden", "false").prev(".year-number").attr("aria-hidden", "false");
                            $(".ht-parekh-wrapper .year-number:nth-child(" + visible_history_points + ")").nextAll(".year-number").attr("aria-hidden", "true");

                        }

                    }
                }
                else if (get_next_hidden_el == "true") {
                    var next_el_length = $(this).nextAll(".year-number").length;
                    var prev_el_length = $(this).prevAll('.year-number[aria-hidden="true"]').length;

                    if (next_el_length == 1) {
                        var translate_val = (1 + prev_el_length) * current_width_of_el;
                        var updated_val = translate_val;
                        var new_visible_history_points = prev_el_length + 2;

                        $(".ht-parekh-wrapper .timeline-track").css({
                            'transform': 'translate3d(-' + updated_val + 'px, 0px, 0px)'
                        });
                        $(this).next(".year-number").attr("aria-hidden", "false");
                        $(".ht-parekh-wrapper .year-number:nth-child(" + new_visible_history_points + ")").prevAll(".year-number").attr("aria-hidden", "true");
                    }
                    if (next_el_length >= 2) {
                        var translate_val = (2 + prev_el_length) * current_width_of_el;
                        var updated_val = translate_val;
                        var new_visible_history_points = prev_el_length + 3;

                        $(".ht-parekh-wrapper .timeline-track").css({
                            'transform': 'translate3d(-' + updated_val + 'px, 0px, 0px)'
                        });
                        if (next_el_length == 2) {
                            $(this).nextAll(".year-number").attr("aria-hidden", "false")
                        }
                        else {
                            $(this).next(".year-number").attr("aria-hidden", "false").next(".year-number").attr("aria-hidden", "false");
                        }
                        $(".ht-parekh-wrapper .year-number:nth-child(" + new_visible_history_points + ")").prevAll(".year-number").attr("aria-hidden", "true");
                    }
                }

                if (visible_history_points == 6) {
                    $(".ht-parekh-wrapper .year-number").removeClass("history-point-current history-point-active history-point-hyphen")
                    $(this).addClass("history-point-current history-point-active");

                    if ($(".ht-parekh-wrapper #year-" + get_card_year).prev(".timeline-year").length) {
                        $(this).prev(".year-number").addClass("history-point-current");
                        $(this).prev(".year-number").addClass("history-point-hyphen");
                    }
                    else {
                        $(this).addClass("history-point-active");
                        $(this).addClass("history-point-hyphen");
                        $(this).next(".year-number").addClass("history-point-current");
                    }
                }
                else {
                    $(".ht-parekh-wrapper .year-number").removeClass("history-point-current history-point-active history-point-hyphen")
                    $(this).addClass("history-point-current history-point-active");
                }

                var el_before_current = $(".ht-parekh-wrapper .year-number.history-point-current").first().prevAll(".year-number[aria-hidden='false']").length;
                var updated_active_track = el_before_current * current_width_of_el + (el_before_current * 4);
                $(this).closest(".timeline-list").find(".active-track ").css("margin-left", updated_active_track + "px");

                if (visible_history_points == 6) {
                    $(".ht-parekh-wrapper .timeline-year.history-point-current").first().addClass("fadeOutDown animated").removeClass('animactive');
                    setTimeout(function () {
                        $(".ht-parekh-wrapper .timeline-year.history-point-current").last().addClass("fadeOutDown animated").removeClass('animactive');
                    }, 100);
                }
                else {
                    $(".ht-parekh-wrapper .timeline-year.history-point-current").addClass("fadeOutDown animated").removeClass('animactive');
                }

                setTimeout(function () {
                    $(".ht-parekh-wrapper .timeline-year").removeClass("fadeOutDown animated fadeInUp ");
                    trigger_control = 1;
                }, 0);

                if (visible_history_points == 6) {
                    if ($(".ht-parekh-wrapper #year-" + get_card_year).prev(".timeline-year").length) {
                        $(".ht-parekh-wrapper .timeline-year").removeClass("animactive");
                        $(".ht-parekh-wrapper #year-" + get_card_year).prev(".timeline-year").delay(100).addClass("animactive fadeInUp animated");
                        $(".ht-parekh-wrapper #year-" + get_card_year).delay(200).addClass("animactive fadeInUp animated");
                    }
                    else {
                        $(".ht-parekh-wrapper .timeline-year").removeClass("animactive");
                        $(".ht-parekh-wrapper #year-" + get_card_year).delay(100).addClass("animactive fadeInUp animated");
                        $(".ht-parekh-wrapper #year-" + get_card_year).next(".timeline-year").delay(200).addClass("animactive fadeInUp animated");
                    }
                }
                else {
                    $(".ht-parekh-wrapper .timeline-year").removeClass("animactive");
                    $(".ht-parekh-wrapper #year-" + get_card_year).addClass("animactive fadeInUp animated");
                }
            }

            if ($(this).prev(".year-number").length >= 1 && $(this).next(".year-number").length >= 1) {
                $(this).closest("section").find(".slide-btn").addClass("active-btn");
            }
            else if ($(this).prev(".year-number").length == 0 && $(this).next(".year-number").length >= 1) {
                $(this).closest("section").find(".prev-btn").removeClass("active-btn");
                $(this).closest("section").find(".next-btn").addClass("active-btn");
            }
            else if ($(this).prev(".year-number").length >= 1 && $(this).next(".year-number").length == 0) {
                $(this).closest("section").find(".next-btn").removeClass("active-btn");
                $(this).closest("section").find(".prev-btn").addClass("active-btn");
            }
            else if ($(this).prev(".year-number").length == 0 && $(this).next(".year-number").length == 0) {
                $(this).closest("section").find(".next-btn").removeClass("active-btn");
                $(this).closest("section").find(".prev-btn").removeClass("active-btn");
            }
        });

        $(".milestone-wrapper .year-number ").on('click', function () {
            if (trigger_m_control == 1 && !$(this).hasClass("history-point-active")) {
                trigger_m_control = 2;
                var get_card_year = $(this).attr("data-year");
                var get_prev_hidden_el = $(this).prev().attr("aria-hidden");
                var get_next_hidden_el = $(this).next().attr("aria-hidden");
                var current_width_of_el = $(this).width();
                if (get_prev_hidden_el == "true") {

                    var prev_el_length = $(this).prevAll(".year-number").length;
                    
                    if (prev_el_length == 1) {
                        var translate_val = 1 * current_width_of_el;
                        var updated_val = translate_val;

                        $(".milestone-wrapper .timeline-track").css({
                            'transform': 'translate3d(0px, 0px, 0px)'
                        });
                        $(this).prev(".year-number").attr("aria-hidden", "false");
                        $(".milestone-wrapper .year-number:nth-child(" + visible_history_points + ")").nextAll(".year-number").attr("aria-hidden", "true");
                    }
                    if (prev_el_length >= 2) {

                        if (prev_el_length > 2) {

                            var new_current_width_of_el = prev_el_length * current_width_of_el;
                            var translate_val = 2 * current_width_of_el;
                            var updated_val = new_current_width_of_el - translate_val;
                            var new_visible_history_points = visible_history_points + (prev_el_length - 2);
                            $(".milestone-wrapper .timeline-track").css({
                                'transform': 'translate3d(-' + updated_val + 'px, 0px, 0px)'
                            });
                            $(this).prev(".year-number").attr("aria-hidden", "false").prev(".year-number").attr("aria-hidden", "false");

                            $(".milestone-wrapper .year-number:nth-child(" + new_visible_history_points + ")").nextAll(".year-number").attr("aria-hidden", "true");

                        }
                        else {
                            var translate_val = 2 * current_width_of_el;
                            var updated_val = translate_val;

                            $(".milestone-wrapper .timeline-track").css({
                                'transform': 'translate3d(0px, 0px, 0px)'
                            });
                            $(this).prev(".year-number").attr("aria-hidden", "false").prev(".year-number").attr("aria-hidden", "false");
                            $(".milestone-wrapper .year-number:nth-child(" + visible_history_points + ")").nextAll(".year-number").attr("aria-hidden", "true");
                        }
                    }
                }
                else if (get_next_hidden_el == "true") {
                    var next_el_length = $(this).nextAll(".year-number").length;
                    var prev_el_length = $(this).prevAll('.year-number[aria-hidden="true"]').length;

                    if (next_el_length == 1) {
                        var translate_val = (1 + prev_el_length) * current_width_of_el;
                        var updated_val = translate_val;
                        var new_visible_history_points = prev_el_length + 2;

                        $(".milestone-wrapper .timeline-track").css({
                            'transform': 'translate3d(-' + updated_val + 'px, 0px, 0px)'
                        });
                        $(this).next(".year-number").attr("aria-hidden", "false");
                        $(".milestone-wrapper .year-number:nth-child(" + new_visible_history_points + ")").prevAll(".year-number").attr("aria-hidden", "true");
                    }
                    if (next_el_length >= 2) {

                        var translate_val = (2 + prev_el_length) * current_width_of_el;
                        var updated_val = translate_val;
                        var new_visible_history_points = prev_el_length + 3;

                        $(".milestone-wrapper .timeline-track").css({
                            'transform': 'translate3d(-' + updated_val + 'px, 0px, 0px)'
                        });
                        if (next_el_length == 2) {
                            $(this).nextAll(".year-number").attr("aria-hidden", "false")
                        }
                        else {
                            $(this).next(".year-number").attr("aria-hidden", "false").next(".year-number").attr("aria-hidden", "false");
                        }
                        $(".milestone-wrapper .year-number:nth-child(" + new_visible_history_points + ")").prevAll(".year-number").attr("aria-hidden", "true");
                    }
                }

                if (visible_history_points == 6) {
                    $(".milestone-wrapper .year-number").removeClass("history-point-current history-point-active history-point-hyphen")
                    $(this).addClass("history-point-current history-point-active");

                    if ($(".milestone-wrapper #year-" + get_card_year).prev(".timeline-year").length) {
                        $(this).prev(".year-number").addClass("history-point-current");
                        $(this).prev(".year-number").addClass("history-point-hyphen");
                    }
                    else {
                        $(this).addClass("history-point-active");
                        $(this).addClass("history-point-hyphen");
                        $(this).next(".year-number").addClass("history-point-current");
                    }
                }
                else {
                    $(".milestone-wrapper .year-number").removeClass("history-point-current history-point-active history-point-hyphen")
                    $(this).addClass("history-point-current history-point-active");
                }

                var el_before_current = $(".milestone-wrapper .year-number.history-point-current").first().prevAll(".year-number[aria-hidden='false']").length;
                var updated_active_track = el_before_current * current_width_of_el + (el_before_current * 4);
                $(this).closest(".timeline-list").find(".active-track ").css("margin-left", updated_active_track + "px");

                var first_filter_number = $(".milestone-wrapper .year-number.history-point-current").first().attr("data-year");
                var last_filter_number = $(".milestone-wrapper .year-number.history-point-current").last().attr("data-year");
                if (visible_history_points == 6) {
                    var get_ht = $(".milestone-details.timeline-data").outerHeight(true, true);
                    $(".milestone-details.timeline-data").height(get_ht + "px");
                    $(".milestone-wrapper .timeline-year").fadeOut(100);
                    setTimeout(function () {
                        $(".milestone-wrapper .timeline-year").each(function () {
                            var tag_year = $(this).attr("data-tag-year");
                            if (tag_year >= first_filter_number && tag_year <= last_filter_number) {
                                $(this).fadeIn();
                            }
                        });
                        $(".milestone-details.timeline-data").css({
                            'min-height': 'inherit',
                            "height": "inherit"
                        });
                    }, 500)
                }
                else {
                    var get_ht = $(".milestone-details.timeline-data").outerHeight(true, true);
                    $(".milestone-details.timeline-data").height(get_ht + "px");
                    $(".milestone-wrapper .timeline-year").fadeOut(100);
                    setTimeout(function () {
                        $(".milestone-wrapper #year-" + get_card_year).fadeIn();
                        // $(".milestone-details.timeline-data").removeAttr('height');            
                        $(".milestone-details.timeline-data").css({
                            'min-height': 'inherit',
                            "height": "inherit"
                        });
                    }, 500)
                }

                setTimeout(function () {
                    trigger_m_control = 1;
                }, 0);

            }
            if ($(this).prev(".year-number").length >= 1 && $(this).next(".year-number").length >= 1) {
                $(this).closest("section").find(".slide-btn").addClass("active-btn");
            }
            else if ($(this).prev(".year-number").length == 0 && $(this).next(".year-number").length >= 1) {
                $(this).closest("section").find(".prev-btn").removeClass("active-btn");
                $(this).closest("section").find(".next-btn").addClass("active-btn");
            }
            else if ($(this).prev(".year-number").length >= 1 && $(this).next(".year-number").length == 0) {
                $(this).closest("section").find(".next-btn").removeClass("active-btn");
                $(this).closest("section").find(".prev-btn").addClass("active-btn");
            }
            else if ($(this).prev(".year-number").length == 0 && $(this).next(".year-number").length == 0) {
                $(this).closest("section").find(".next-btn").removeClass("active-btn");
                $(this).closest("section").find(".prev-btn").removeClass("active-btn");
            }
        });

        var resizeId;
        $(window).resize(function () {
            clearTimeout(resizeId);
            resizeId = setTimeout(doneResizing, 500);

        });

        function doneResizing() {
            var el_before_current = $(".ht-parekh-wrapper .year-number.history-point-current").first().prevAll(".year-number[aria-hidden='false']").length;
            var current_width_of_el = $(".ht-parekh-wrapper .year-number").width();
            var updated_active_track = el_before_current * current_width_of_el;
            $(".ht-parekh-wrapper .active-track ").css("margin-left", updated_active_track + "px");
        }

        $('.path-about-us a[data-toggle="tab"]').on('show.bs.tab', function (e) {
        });

        $('.path-about-us a[data-toggle="tab"]').on('shown.bs.tab', function (e) {

            if ($("body").hasClass("path-about-us")) {

                if (!$(".ht-parekh-wrapper .year-number").hasClass("history-point-current")) {
                    $(".ht-parekh-wrapper .year-number:first-child").trigger('click');

                }
                if (!$(".milestone-wrapper .year-number").hasClass("history-point-current")) {

                    $(".milestone-wrapper .year-number:first-child").trigger('click');
                }
            }
        });

        $(".year-title ").on('click', function () {
            $(".year-list").stop(true, true).slideToggle();
        })
        $(".year-number-list").on('click', function () {
            var get_text = $(this).text();
            var get_card_year = $(this).attr("data-year");
            $(".year-dropdown .year-title").text(get_text);
            var get_ht = $(".milestone-details.timeline-data").outerHeight(true, true);
            $(".milestone-details.timeline-data").height(get_ht + "px");
            $(".milestone-wrapper .timeline-year").fadeOut(100);
            setTimeout(function () {
                $(".milestone-wrapper #year-" + get_card_year).fadeIn();
                $(".milestone-details.timeline-data").css({
                    'min-height': 'inherit',
                    "height": "inherit"
                });
            }, 200);
            $(".year-list").slideUp();
        });
    });
})