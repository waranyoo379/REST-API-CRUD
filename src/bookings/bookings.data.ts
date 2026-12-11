export const ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;
export type Room = (typeof ROOMS)[number];

export type Booking = {
  id: number;
  room: Room;
  bookedBy: string;
  date: string; // YYYY-MM-DD
  startHour: number; // 8-18
  hours: number; // 1-4
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-03-02', startHour: 9, hours: 2 },
  { id: 2, room: 'R301', bookedBy: 'วิภา รักเรียน', date: '2026-03-02', startHour: 13, hours: 3 },
  { id: 3, room: 'R302', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-03-02', startHour: 10, hours: 1 },
  { id: 4, room: 'R401', bookedBy: 'ปวีณา สุขเจริญ', date: '2026-03-03', startHour: 8, hours: 4 },
  { id: 5, room: 'R402', bookedBy: 'อนุชา พรหมมา', date: '2026-03-03', startHour: 14, hours: 2 },
  { id: 6, room: 'R301', bookedBy: 'สิรินทร์ ใจงาม', date: '2026-03-04', startHour: 9, hours: 4 },
  { id: 7, room: 'R302', bookedBy: 'สมชาย ใจดี', date: '2026-03-04', startHour: 15, hours: 2 },
  { id: 8, room: 'R401', bookedBy: 'วิภา รักเรียน', date: '2026-03-05', startHour: 11, hours: 2 },
  { id: 9, room: 'R402', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-03-05', startHour: 16, hours: 1 },
  { id: 10, room: 'R301', bookedBy: 'ปวีณา สุขเจริญ', date: '2026-03-06', startHour: 10, hours: 3 },
];
