/* exported init, fillPreferencesWindow */

import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';

import {ExtensionPreferences, gettext as _} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

const INDICATOR_VISIBLE = 'indicator-visible';
const INDICATOR_POSITION = 'indicator-position';
const INDICATOR_INDEX = 'indicator-index';

const PANEL_DATE_FORMAT = 'panel-date-format';
const PANEL_PERSIAN_DIGITS = 'panel-persian-digits';

const CAL_PERSIAN_WEEKDAY = 'calendar-persian-weekday';
const CAL_PERSIAN_DIGITS = 'calendar-persian-digits';

const EVENTS_GREGORIAN_ACTIVE = 'events-gregorian-active';
const EVENTS_PERSIAN_ACTIVE = 'events-persian-active';
const EVENTS_HIJRI_ACTIVE = 'events-hijri-active';
const EVENTS_INTERNATIONAL_ACTIVE = 'events-international-active';

export default class PersianCalendarPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();

        // Create a preferences page and group
        const page = new Adw.PreferencesPage();


        /** ********* Indicator Settings **************/

        const indicatorGroup = new Adw.PreferencesGroup();
        page.add(indicatorGroup);

        // Create a new preferences row
        const showIndicatorRow = new Adw.ActionRow({title: 'Show Extension Indicator'});
        indicatorGroup.add(showIndicatorRow);


        // Create the switch and bind its value to the `INDICATOR_VISIBLE` key
        const showIndicatorSwitch = new Gtk.Switch({
            active: settings.get_boolean(INDICATOR_VISIBLE),
            valign: Gtk.Align.CENTER,
        });
        settings.bind(
            INDICATOR_VISIBLE,
            showIndicatorSwitch,
            'active',
            Gio.SettingsBindFlags.DEFAULT
        );

        // Add the switch to the row
        showIndicatorRow.add_suffix(showIndicatorSwitch);
        showIndicatorRow.activatable_widget = showIndicatorSwitch;

        const indicatorPosRow = new Adw.ActionRow({title: 'Position'});
        indicatorGroup.add(indicatorPosRow);

        const indicatorPos = new Gtk.ComboBoxText({
            active: settings.get_string(INDICATOR_POSITION),
        });
        indicatorPos.append('left', 'left');
        indicatorPos.append('center', 'center');
        indicatorPos.append('right', 'right');
        settings.bind(
            INDICATOR_POSITION,
            indicatorPos,
            'active-id',
            Gio.SettingsBindFlags.DEFAULT
        );

        indicatorPosRow.add_suffix(indicatorPos);

        const indicatorIndex = new Gtk.SpinButton();
        let indicatorIndexAdjustment = new Gtk.Adjustment();
        indicatorIndexAdjustment.set_lower(-99);
        indicatorIndexAdjustment.set_upper(99);
        indicatorIndexAdjustment.set_step_increment(1);
        indicatorIndex.set_adjustment(indicatorIndexAdjustment);
        indicatorIndex.set_value(settings.get_int(INDICATOR_INDEX));
        settings.bind(INDICATOR_INDEX, indicatorIndex, 'value', Gio.SettingsBindFlags.DEFAULT);

        indicatorPosRow.add_suffix(indicatorIndex);

        /** ************ End Indicator Settings ***************/


        /** ************ Locale Settings ***************/

        const localeGroup = new Adw.PreferencesGroup();
        page.add(localeGroup);

        const panelFormatRow = new Adw.ActionRow({title: 'Panel Date Format'});
        localeGroup.add(panelFormatRow);

        const panelFormat = new Gtk.Entry();
        panelFormat.set_text(settings.get_string(PANEL_DATE_FORMAT));
        panelFormat.connect('changed', innerFormat => {
            settings.set_string(PANEL_DATE_FORMAT, innerFormat.text);
        });
        panelFormatRow.add_suffix(panelFormat);

        const panelPersianDigitRow = new Adw.ActionRow({title: 'Use Persian Digits in panel'});
        localeGroup.add(panelPersianDigitRow);

        const panelPersianDigitSwitch = new Gtk.Switch({
            active: settings.get_boolean(PANEL_PERSIAN_DIGITS),
            valign: Gtk.Align.CENTER,
        });
        settings.bind(
            PANEL_PERSIAN_DIGITS,
            panelPersianDigitSwitch,
            'active',
            Gio.SettingsBindFlags.DEFAULT
        );
        panelPersianDigitRow.add_suffix(panelPersianDigitSwitch);
        panelPersianDigitRow.activatable_widget = panelPersianDigitSwitch;

        const calPersianWeekdayRow = new Adw.ActionRow({title: 'Use Persian Weekday in calendar'});
        localeGroup.add(calPersianWeekdayRow);

        const calPersianWeekdaySwitch = new Gtk.Switch({
            active: settings.get_boolean(CAL_PERSIAN_WEEKDAY),
            valign: Gtk.Align.CENTER,
        });
        settings.bind(
            CAL_PERSIAN_WEEKDAY,
            calPersianWeekdaySwitch,
            'active',
            Gio.SettingsBindFlags.DEFAULT
        );
        calPersianWeekdayRow.add_suffix(calPersianWeekdaySwitch);
        calPersianWeekdayRow.activatable_widget = calPersianWeekdaySwitch;

        const persianCalNumRow = new Adw.ActionRow({title: 'Use Persian Digits in Calendar'});
        localeGroup.add(persianCalNumRow);

        const persianCalNum = new Gtk.Switch({
            active: settings.get_boolean(CAL_PERSIAN_DIGITS),
            valign: Gtk.Align.CENTER,
        });
        settings.bind(
            CAL_PERSIAN_DIGITS,
            persianCalNum,
            'active',
            Gio.SettingsBindFlags.DEFAULT
        );
        persianCalNumRow.add_suffix(persianCalNum);
        persianCalNumRow.activatable_widget = persianCalNum;

        /** ************ End Locale Settings ***************/


        /** ************ Event Settings ***************/

        const eventsGroup = new Adw.PreferencesGroup();
        page.add(eventsGroup);

        // Event Switchs
        const gregorianEventsRow = new Adw.ActionRow({title: 'Show Gregorian Events'});
        eventsGroup.add(gregorianEventsRow);

        const gregorianEventsSwitch = new Gtk.Switch({
            active: settings.get_boolean(EVENTS_GREGORIAN_ACTIVE),
            valign: Gtk.Align.CENTER,
        });
        settings.bind(
            EVENTS_GREGORIAN_ACTIVE,
            gregorianEventsSwitch,
            'active',
            Gio.SettingsBindFlags.DEFAULT
        );
        gregorianEventsRow.add_suffix(gregorianEventsSwitch);
        gregorianEventsRow.activatable_widget = gregorianEventsSwitch;

        const persianEventRow = new Adw.ActionRow({title: 'Show Persian Events'});
        eventsGroup.add(persianEventRow);

        const persianEventsSwitch = new Gtk.Switch({
            active: settings.get_boolean(EVENTS_PERSIAN_ACTIVE),
            valign: Gtk.Align.CENTER,
        });
        settings.bind(
            EVENTS_PERSIAN_ACTIVE,
            persianEventsSwitch,
            'active',
            Gio.SettingsBindFlags.DEFAULT
        );
        persianEventRow.add_suffix(persianEventsSwitch);
        persianEventRow.activatable_widget = persianEventsSwitch;

        const hijriEventsRow = new Adw.ActionRow({title: 'Show Hijri Events'});
        eventsGroup.add(hijriEventsRow);

        const hijriEventsSwitch = new Gtk.Switch({
            active: settings.get_boolean(EVENTS_HIJRI_ACTIVE),
            valign: Gtk.Align.CENTER,
        });
        settings.bind(
            EVENTS_HIJRI_ACTIVE,
            hijriEventsSwitch,
            'active',
            Gio.SettingsBindFlags.DEFAULT
        );
        hijriEventsRow.add_suffix(hijriEventsSwitch);
        hijriEventsRow.activatable_widget = hijriEventsSwitch;

        const internationalEventRow = new Adw.ActionRow({title: 'Show International World Events'});
        eventsGroup.add(internationalEventRow);

        const internationalEventsSwitch = new Gtk.Switch({
            active: settings.get_boolean(EVENTS_INTERNATIONAL_ACTIVE),
            valign: Gtk.Align.CENTER,
        });
        settings.bind(
            EVENTS_INTERNATIONAL_ACTIVE,
            internationalEventsSwitch,
            'active',
            Gio.SettingsBindFlags.DEFAULT
        );
        internationalEventRow.add_suffix(internationalEventsSwitch);
        internationalEventRow.activatable_widget = internationalEventsSwitch;

        /** ************ End Event Settings ***************/

        // Add our page to the window
        window.add(page);
    }
}
