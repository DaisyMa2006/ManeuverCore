declare var require: any;
var $ = require('jquery');

export default class MultiSortableUtils {

    load(){
        $.fn.multiselectable = function(options) {
            if (!options) {
                options = {}
            }
            options = $.extend({}, $.fn.multiselectable.defaults, options);
            
            function mouseDown(e) {
                var item = $(this),
                    parent = item.parent()
    
                var prev = parent.find('.previous');
                prev = prev.length ? prev : $(parent.find('.' + options.selectedClass)[0]).addClass('previous');
    
                if (e.shiftKey) {
                    if (item.hasClass(options.selectedClass)) {
                        item.removeClass(options.selectedClass).removeClass('previous')
                        if (item.not('.child').length) {
                            item.nextUntil(':not(.child)').removeClass(options.selectedClass);
                        }
                    }
                    else {
                        parent.find('.previous').removeClass('previous');
                        item.addClass(options.selectedClass).addClass('previous')
                        if (item.not('.child').length) {
                            item.nextUntil(':not(.child)').addClass(options.selectedClass);
                        }
                    }
                }
    
                if (!e.shiftKey) {
                    parent.find('.previous').removeClass('previous');
                    if (!item.hasClass(options.selectedClass)) {
                        parent.find('.' + options.selectedClass).removeClass(options.selectedClass);
                        item.addClass(options.selectedClass).addClass('previous');
                        if (item.not('.child').length) {
                            item.nextUntil(':not(.child)').addClass(options.selectedClass);
                        }
                    }
                }
    
                options.mousedown(e, item);
            }
    
            function click(e) {
                // if ( $(this).is('.ui-draggable-dragging') ) {
                //     return;
                // }
    
                // var item = $(this),  parent = item.parent();
    
                // if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                //     parent.find('.previous').removeClass('previous');
                //     parent.find('.' + options.selectedClass).removeClass(options.selectedClass);
                //     item.addClass(options.selectedClass).addClass('previous');
                //     if (item.not('.child').length) {
                //         item.nextUntil(':not(.child)').addClass(options.selectedClass);
                //     }
                // }
    
            }
    
            return this.each(function() {
                var list = $(this);
                if (!list.data('multiselectable')) {
                    list.data('multiselectable', true)
                        .delegate(options.items, 'mousedown', mouseDown);
                        //.delegate(options.items, 'click', click).enableSelection();
                        // .disableSelection();
                }
            })
        };
    
        $.fn.multiselectable.defaults = {
            //click: function(event, elem) {},
            mousedown: function(event, elem) {},
            selectedClass: 'selected',
            items: 'li'
        };
    
    
        $.fn.multisortable = function(options) {
            if (!options) {
                options = {}
            }
            var settings = $.extend({}, $.fn.multisortable.defaults, options);
    
            function regroup(item, list) {
                if (list.find('.' + settings.selectedClass).length > 0) {
                    var myIndex = item.data('i');
                    var itemsBefore = list.find('.' + settings.selectedClass).filter(function() {
                        return $(this).data('i') < myIndex
                    }).css({
                            position: '',
                            width: '',
                            left: '',
                            top: '',
                            zIndex: ''
                        });
    
                    item.before(itemsBefore);
                    var itemsAfter = list.find('.' + settings.selectedClass).filter(function() {
                        return $(this).data('i') > myIndex
                    }).css({
                            position: '',
                            width: '',
                            left: '',
                            top: '',
                            zIndex: ''
                        });
    
                    item.after(itemsAfter);
                    setTimeout(function() {
                        itemsAfter.add(itemsBefore).addClass(settings.selectedClass);
                        options.regroup(list);
                    }, 0);
                }
            }
    
            return this.each(function() {
                var list = $(this);

                list.multiselectable({
                    selectedClass: settings.selectedClass,
                    click: settings.click,
                    items: settings.items,
                    //mousedown: settings.mousedown
                });

                options.cancel = settings.items + ':not(.' + settings.selectedClass + ')';
                options.placeholder = settings.placeholder;
                options.start = function(event, ui) {
                    if (ui.item.hasClass(settings.selectedClass)) {
                        var parent = ui.item.parent();
    
        
                        parent.find('.' + settings.selectedClass).each(function(i) {
                            $(this).data('i', i);
                        });
    
                        var height = parent.find('.' + settings.selectedClass).length * ui.item.outerHeight();
                        ui.placeholder.height(height);
                    }
    
                    settings.start(event, ui);
                };
    
                options.stop = function(event, ui) {
                    regroup(ui.item, ui.item.parent());
                    settings.stop(event, ui);
                };
    
                options.sort = function(event, ui) {
                    var parent = ui.item.parent(),
                        myIndex = ui.item.data('i'),
                        top = parseInt(ui.item.css('top').replace('px', '')),
                        left = parseInt(ui.item.css('left').replace('px', ''));
    

                    $.fn.reverse =Array.prototype.reverse
    
                    var height = 0;
                    $('.' + settings.selectedClass, parent).filter(function() {
                        return $(this).data('i') < myIndex;
                    }).reverse().each(function() {
                            height += $(this).outerHeight();
                            $(this).css({
                                left: left,
                                top: top - height,
                                position: 'absolute',
                                zIndex: 1000,
                                width: ui.item.width()
                            })
                        });
    
                    height = ui.item.outerHeight();
                    $('.' + settings.selectedClass, parent).filter(function() {
                        return $(this).data('i') > myIndex;
                    }).each(function() {
                            var item = $(this);
                            item.css({
                                left: left,
                                top: top + height,
                                position: 'absolute',
                                zIndex: 1000,
                                width: ui.item.width()
                            });
    
                            height += item.outerHeight();
                        });
    
                    settings.sort(event, ui);
                };
    
                options.receive = function(event, ui) {
                    regroup(ui.item, ui.sender);
                    settings.receive(event, ui);
                };
    
                list.sortable(options);
            })
        };
    
        $.fn.multisortable.defaults = {
            start: function(event, ui) {},
            stop: function(event, ui) {},
            sort: function(event, ui) {},
            receive: function(event, ui) {},
            //click: function(event, elem) {},
            mousedown: function(event, elem) {},
            regroup: function(event, elem) {},
            selectedClass: 'selected',
            placeholder: 'placeholder',
            items: 'li'
        };
    
    
    }
  }