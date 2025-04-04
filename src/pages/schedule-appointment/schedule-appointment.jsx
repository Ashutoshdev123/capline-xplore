import { Helmet } from 'react-helmet-async';

import ScheduleAppointmentView from 'src/sections/schedule-appointment/schedule-appointment';

export default function ScheduleAppointmentPage() {
  return (
    <>
      <Helmet>
        <title> Schedule Appointment Tracker </title>
      </Helmet>
      <ScheduleAppointmentView />
    </>
  );
}
