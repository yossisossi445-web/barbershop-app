
import { addMinutes, format, parse, isWithinInterval } from 'date-fns';

// Check for overlapping appointments
export const isOverlapping = (
  newStart: string, 
  newEnd: string, 
  existingAppointments: { startTime: string, endTime: string }[]
) => {
  return existingAppointments.some(app => {
    return (newStart < app.endTime && newEnd > app.startTime);
  });
};

// Calculate end time based on service duration
export const calculateEndTime = (start: string, duration: number) => {
  const startDate = parse(start, 'HH:mm', new Date());
  const endDate = addMinutes(startDate, duration);
  return format(endDate, 'HH:mm');
};
