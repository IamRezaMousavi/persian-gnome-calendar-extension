// Abstraction for an appointment/event in a calendar
/* exported EventSource */

import GObject from 'gi://GObject';

import {
    GregorianEvents,
    PersianEvents,
    HijriEvents,
    InternationalEvents
} from './events.js';


const EVENTS_GREGORIAN_ACTIVE = 'events-gregorian-active';
const EVENTS_PERSIAN_ACTIVE = 'events-persian-active';
const EVENTS_HIJRI_ACTIVE = 'events-hijri-active';
const EVENTS_INTERNATIONAL_ACTIVE = 'events-international-active';

// Repository for appointments/events - e.g. the contents of a calendar

export const EventSource = GObject.registerClass({
    Signals: {'changed': {}},
}, class EventSource extends GObject.Object {
    _init(settings) {
        super._init();
        this.settings = settings;

        this.settings.connect(`changed::${EVENTS_GREGORIAN_ACTIVE}`, this._onSettingsChange.bind(this));
        this.settings.connect(`changed::${EVENTS_PERSIAN_ACTIVE}`, this._onSettingsChange.bind(this));
        this.settings.connect(`changed::${EVENTS_HIJRI_ACTIVE}`, this._onSettingsChange.bind(this));
        this.settings.connect(`changed::${EVENTS_INTERNATIONAL_ACTIVE}`, this._onSettingsChange.bind(this));

        this.gregorianEventsActive = this.settings.get_boolean(EVENTS_GREGORIAN_ACTIVE);
        this.persianEventsActive = this.settings.get_boolean(EVENTS_PERSIAN_ACTIVE);
        this.hijriEventsActive = this.settings.get_boolean(EVENTS_HIJRI_ACTIVE);
        this.internationalEventsActive = this.settings.get_boolean(EVENTS_INTERNATIONAL_ACTIVE);

        this._gregorianEvents = new GregorianEvents();
        this._persianEvents = new PersianEvents();
        this._hijriEvents = new HijriEvents();
        this._InternationalEvents = new InternationalEvents();
    }

    _onSettingsChange() {
        this.gregorianEventsActive = this.settings.get_boolean(EVENTS_GREGORIAN_ACTIVE);
        this.persianEventsActive = this.settings.get_boolean(EVENTS_PERSIAN_ACTIVE);
        this.hijriEventsActive = this.settings.get_boolean(EVENTS_HIJRI_ACTIVE);
        this.internationalEventsActive = this.settings.get_boolean(EVENTS_INTERNATIONAL_ACTIVE);
    }

    getEvents(_begin, _end) {
        this._result = [];

        if (this.gregorianEventsActive) {
            let gregorianEvents = this._gregorianEvents.getEvents(_begin);
            this._result = this._result.concat(gregorianEvents);
        }

        if (this.persianEventsActive) {
            let persianEvents = this._persianEvents.getEvents(_begin);
            this._result = this._result.concat(persianEvents);
        }

        if (this.hijriEventsActive) {
            let hijriEvents = this._hijriEvents.getEvents(_begin);
            this._result = this._result.concat(hijriEvents);
        }

        if (this.internationalEventsActive) {
            let internationalEvents = this._InternationalEvents.getEvents(_begin);
            this._result = this._result.concat(internationalEvents);
        }

        return this._result;
    }

    hasEvents(_day) {
        let has = false;
        if (this.gregorianEventsActive)
            has ||= this._gregorianEvents.hasEvents(_day);
        if (this.persianEventsActive)
            has ||= this._persianEvents.hasEvents(_day);
        if (this.hijriEventsActive)
            has ||= this._hijriEvents.hasEvents(_day);
        if (this.internationalEventsActive)
            has ||= this._InternationalEvents.hasEvents(_day);
        return has;
    }

    isHoliday(_day) {
        let answer = false;
        if (this.gregorianEventsActive)
            answer ||= this._gregorianEvents.isHoliday(_day);
        if (this.persianEventsActive)
            answer ||= this._persianEvents.isHoliday(_day);
        if (this.hijriEventsActive)
            answer ||= this._hijriEvents.isHoliday(_day);
        return answer;
    }
});
