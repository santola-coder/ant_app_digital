// utils/dateForm.js
import moment from 'moment-timezone'

const TZ = 'Asia/Phnom_Penh'

/* ================= UI FORMAT ================= */
export function formatDate(date) {
    return moment(date)
        .tz(TZ)
        .format('DD MMM, HH : mm')
}

/* ================= LAST MONTH (API) ================= */
export function getLastMonthRange() {
    const start = moment().tz(TZ).subtract(1, 'month').startOf('month')
    const end = moment().tz(TZ).subtract(1, 'month').endOf('month')

    return {
        from: start.format('YYYY-MM-DD'),
        to: end.format('YYYY-MM-DD')
    }
}

/* ================= CURRENT WEEK (API) ================= */
export function getWeekRange(date = new Date()) {
    const start = moment(date).tz(TZ).startOf('isoWeek') // Monday
    const end = moment(date).tz(TZ).endOf('isoWeek')     // Sunday

    return {
        from: start.format('YYYY-MM-DD'),
        to: end.format('YYYY-MM-DD')
    }
}