import React from "react";
import dayjs, { Dayjs } from "dayjs";

export interface CalendarEvent {
  title: string;
  description: string;
  // EventModal 의 labelsClasses.find() 결과라 undefined 일 수 있다
  label: string | undefined;
  day: number;
  id: number;
}

export interface Label {
  label: string | undefined;
  checked: boolean;
}

export interface CalEventAction {
  type: "push" | "update" | "delete";
  payload: CalendarEvent;
}

export interface GlobalContextValue {
  monthIndex: number;
  setMonthIndex: (index: number) => void;
  smallCalendarMonth: number | null;
  setSmallCalendarMonth: (index: number | null) => void;
  daySelected: Dayjs;
  setDaySelected: (day: Dayjs) => void;
  showEventModal: boolean;
  setShowEventModal: (show: boolean) => void;
  dispatchCalEvent: (action: CalEventAction) => void;
  savedEvents: CalendarEvent[];
  selectedEvent: CalendarEvent | null;
  setSelectedEvent: (evt: CalendarEvent | null) => void;
  setLabels: React.Dispatch<React.SetStateAction<Label[]>>;
  labels: Label[];
  updateLabel: (label: Label) => void;
  filteredEvents: CalendarEvent[];
}

const GlobalContext = React.createContext<GlobalContextValue>({
  monthIndex: 0,
  setMonthIndex: (index) => {},
  smallCalendarMonth: 0,
  setSmallCalendarMonth: (index) => {},
  daySelected: dayjs(),
  setDaySelected: (day) => {},
  showEventModal: false,
  setShowEventModal: () => {},
  dispatchCalEvent: ({ type, payload }) => {},
  savedEvents: [],
  selectedEvent: null,
  setSelectedEvent: () => {},
  setLabels: () => {},
  labels: [],
  updateLabel: () => {},
  filteredEvents: [],
});

export default GlobalContext;
